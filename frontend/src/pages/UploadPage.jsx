import React, { useState } from 'react';
import { Upload, Link2, CheckCircle2, AlertTriangle, Cpu, Film } from 'lucide-react';

export default function UploadPage({ onIngestSuccess }) {
  const [file, setFile] = useState(null);
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [history, setHistory] = useState([
    { name: "FastAPI-Architecture-Review.pdf", type: "PDF", date: "2 hours ago", size: "2.4 MB" },
    { name: "pgvector-indexing-benchmark.txt", type: "TXT", date: "1 day ago", size: "450 KB" }
  ]);

  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    setStatus({ type: 'info', message: 'Uploading document...' });
    setTimeout(() => {
      setStatus({ type: 'success', message: 'Document ingested and indexed in pgvector successfully!' });
      setHistory(prev => [{ name: file.name, type: 'PDF', date: 'Just now', size: '1.2 MB' }, ...prev]);
      if (onIngestSuccess) onIngestSuccess('doc-123');
      setLoading(false);
    }, 800);
  };

  return (
    <div className="space-y-8">
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex items-center space-x-6">
        <Cpu className="w-8 h-8 text-emerald-400" />
        <div>
          <h2 className="text-xl font-bold text-slate-100">Document Ingestion</h2>
          <p className="text-sm text-slate-400">Upload documents or YouTube links to index in pgvector.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 bg-slate-900 border border-slate-800 rounded-2xl">
          <form onSubmit={handleFileUpload} className="space-y-6">
            <input type="file" onChange={(e) => setFile(e.target.files[0])} className="w-full text-slate-350" />
            <button type="submit" className="w-full py-3 bg-indigo-650 text-slate-100 rounded-xl font-semibold">Ingest</button>
          </form>
        </div>
      </div>
    </div>
  );
}
