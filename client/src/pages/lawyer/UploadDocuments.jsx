import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getCases, uploadDocument } from '../../services/api';
import toast from 'react-hot-toast';

const UploadDocuments = () => {
  const [cases, setCases] = useState([]);
  const [form, setForm] = useState({ caseId: '', title: '' });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { getCases({ limit: 100 }).then(({ data }) => setCases(data.data)).catch(() => {}); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault(); if (!file) { toast.error('Select a file'); return; }
    setLoading(true);
    const fd = new FormData(); fd.append('file', file); fd.append('title', form.title);
    try { await uploadDocument(form.caseId, fd); toast.success('Document uploaded!'); setFile(null); setForm({ caseId: '', title: '' }); }
    catch { toast.error('Upload failed'); } finally { setLoading(false); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold">Upload Documents</h1>
      <div className="glass-card p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="form-label">Case</label><select className="form-input" value={form.caseId} onChange={e=>setForm({...form,caseId:e.target.value})} required><option value="">Select</option>{cases.map(c=><option key={c._id} value={c._id}>{c.caseNumber} - {c.title}</option>)}</select></div>
          <div><label className="form-label">Document Title</label><input className="form-input" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required /></div>
          <div><label className="form-label">File</label><input type="file" className="form-input" onChange={e=>setFile(e.target.files[0])} required accept=".pdf,.doc,.docx,.jpg,.png" /></div>
          <button type="submit" disabled={loading} className="btn btn-primary">{loading?'Uploading...':'Upload'}</button>
        </form>
      </div>
    </motion.div>
  );
};
export default UploadDocuments;
