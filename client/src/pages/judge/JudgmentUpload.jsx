import { useState } from 'react';
import { motion } from 'framer-motion';
import { createJudgment } from '../../services/api';
import toast from 'react-hot-toast';
import { useEffect } from 'react';
import { getCases, getJudgments } from '../../services/api';
import DataTable from '../../components/common/DataTable';
import { formatDate } from '../../utils/constants';

const JudgmentUpload = () => {
  const [cases, setCases] = useState([]);
  const [judgments, setJudgments] = useState([]);
  const [form, setForm] = useState({ caseId: '', title: '', summary: '', verdict: 'pending', sentence: '' });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const u = (f) => (e) => setForm({...form, [f]: e.target.value});

  useEffect(() => {
    const load = async () => {
      try { const [c, j] = await Promise.all([getCases({ limit: 100 }), getJudgments({})]); setCases(c.data.data); setJudgments(j.data.data); } catch {}
    };
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k,v]) => fd.append(k, v));
      if (file) fd.append('file', file);
      await createJudgment(fd);
      toast.success('Judgment uploaded!');
      setForm({ caseId: '', title: '', summary: '', verdict: 'pending', sentence: '' }); setFile(null);
      const { data } = await getJudgments({});
      setJudgments(data.data);
    } catch { toast.error('Failed'); }
    finally { setLoading(false); }
  };

  const cols = [
    { key: 'title', label: 'Title' },
    { key: 'caseId', label: 'Case', render: r => r.caseId?.caseNumber || 'N/A' },
    { key: 'verdict', label: 'Verdict', render: r => <span className="capitalize font-medium">{r.verdict}</span> },
    { key: 'pronouncedDate', label: 'Date', render: r => formatDate(r.pronouncedDate) },
    { key: 'actions', label: '', render: r => r.fileUrl ? <a href={r.fileUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline">Download</a> : null },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-2xl font-bold">Judgment Upload</h1>
      <div className="glass-card p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="form-label">Case</label><select className="form-input" value={form.caseId} onChange={u('caseId')} required><option value="">Select</option>{cases.map(c=><option key={c._id} value={c._id}>{c.caseNumber} - {c.title}</option>)}</select></div>
            <div><label className="form-label">Title</label><input className="form-input" value={form.title} onChange={u('title')} required /></div>
          </div>
          <div><label className="form-label">Summary</label><textarea className="form-input" rows={3} value={form.summary} onChange={u('summary')} required /></div>
          <div className="grid md:grid-cols-3 gap-4">
            <div><label className="form-label">Verdict</label><select className="form-input" value={form.verdict} onChange={u('verdict')}><option value="guilty">Guilty</option><option value="not-guilty">Not Guilty</option><option value="dismissed">Dismissed</option><option value="settled">Settled</option><option value="pending">Pending</option></select></div>
            <div><label className="form-label">Sentence</label><input className="form-input" value={form.sentence} onChange={u('sentence')} /></div>
            <div><label className="form-label">Document</label><input type="file" className="form-input" onChange={e=>setFile(e.target.files[0])} accept=".pdf,.doc,.docx" /></div>
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary">{loading?'Uploading...':'Upload Judgment'}</button>
        </form>
      </div>
      <h2 className="text-lg font-bold">Previous Judgments</h2>
      <DataTable columns={cols} data={judgments} />
    </motion.div>
  );
};
export default JudgmentUpload;
