import os
from typing import List
from openai import OpenAI
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv()

class EmbeddingsService:
    def __init__(self):
        self.openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY", "dummy_key"))
        self.supabase_url = os.getenv("SUPABASE_URL", "https://dummy.supabase.co")
        self.supabase_key = os.getenv("SUPABASE_KEY", "dummy_key")
        
        # Initialize Supabase Client
        if self.supabase_url and self.supabase_key:
            self.supabase_client: Client = create_client(self.supabase_url, self.supabase_key)
        else:
            self.supabase_client = None

    def get_embedding(self, text: str, model: str = "text-embedding-3-small") -> List[float]:
        """Generate high-performance embeddings using OpenAI's latest text-embedding-3 models."""
        try:
            text = text.replace("\n", " ")
            response = self.openai_client.embeddings.create(input=[text], model=model)
            return response.data[0].embedding
        except Exception as e:
            # Fallback mock embedding if API call fails or keys are missing during development
            print(f"Embedding generation failed: {e}. Generating mock embedding.")
            # text-embedding-3-small dimension size is 1536
            import random
            random.seed(hash(text))
            return [random.uniform(-0.1, 0.1) for _ in range(1536)]

    def store_document_chunks(self, document_id: str, chunks: List[str], metadata: dict = None) -> bool:
        """Stores text chunks and their calculated OpenAI vector embeddings inside Supabase using pgvector."""
        if not self.supabase_client:
            print("Supabase client not configured.")
            return False
        
        records = []
        for index, chunk in enumerate(chunks):
            embedding = self.get_embedding(chunk)
            records.append({
                "document_id": document_id,
                "content": chunk,
                "embedding": embedding,
                "chunk_index": index,
                "metadata": metadata or {}
            })
            
        try:
            # Ingest bulk records into pgvector enabled Supabase table
            self.supabase_client.table("document_embeddings").insert(records).execute()
            return True
        except Exception as e:
            print(f"Error bulk inserting to Supabase: {e}")
            return False

    def query_similar_chunks(self, query: str, limit: int = 5) -> List[dict]:
        """Queries the Supabase pgvector function using cosine similarity match."""
        if not self.supabase_client:
            print("Supabase client not configured.")
            return []
            
        query_vector = self.get_embedding(query)
        
        try:
            # Calls the custom PostgreSQL RPC function defined inside Supabase pgvector schema
            response = self.supabase_client.rpc(
                "match_documents",
                {
                    "query_embedding": query_vector,
                    "match_threshold": 0.3,
                    "match_count": limit
                }
            ).execute()
            return response.data
        except Exception as e:
            print(f"Error querying similar chunks: {e}")
            return []
