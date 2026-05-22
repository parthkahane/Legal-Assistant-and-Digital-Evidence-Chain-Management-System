import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getCases, uploadEvidence } from '../../services/api';
import toast from 'react-hot-toast';

const EvidenceUpload = () => {
  const [cases, setCases] = useState([]);
  const [form, setForm] = useState({ caseId: '', title: '', description: '', fileType: 'document', tags: '' });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const u = (f) => (e) => setForm({...form, [f]: e.target.value});

  useEffect(() => { getCases({ limit: 100 }).then(({ data }) => setCases(data.data)).catch(() => {}); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault(); if (!file) { toast.error('Select file'); return; }
    setLoading(true);
    const fd = new FormData();
    Object.entries(form).forEach(([k,v]) => fd.append(k, v));
    fd.append('file', file);
    try { await uploadEvidence(fd); toast.success('Evidence uploaded!'); setFile(null); setForm({ caseId: '', title: '', description: '', fileType: 'document', tags: '' }); }
    catch { toast.error('Failed'); } finally { setLoading(false); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold">Upload Evidence</h1>
      <div className="glass-card p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="form-label">Case</label><select className="form-input" value={form.caseId} onChange={u('caseId')} required><option value="">Select</option>{cases.map(c=><option key={c._id} value={c._id}>{c.caseNumber} - {c.title}</option>)}</select></div>
          <div><label className="form-label">Title</label><input className="form-input" value={form.title} onChange={u('title')} required /></div>
          <div><label className="form-label">Description</label><textarea className="form-input" rows={3} value={form.description} onChange={u('description')} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Type</label><select className="form-input" value={form.fileType} onChange={u('fileType')}><option value="document">Document</option><option value="image">Image</option><option value="video">Video</option><option value="audio">Audio</option></select></div>
            <div><label className="form-label">Tags</label><input className="form-input" value={form.tags} onChange={u('tags')} placeholder="tag1, tag2" /></div>
          </div>
          <div><label className="form-label">File</label><input type="file" className="form-input" onChange={e=>setFile(e.target.files[0])} required /></div>
          <button type="submit" disabled={loading} className="btn btn-primary">{loading?'Uploading...':'Upload Evidence'}</button>
        </form>
      </div>
    </motion.div>
  );
};
export default EvidenceUpload;
