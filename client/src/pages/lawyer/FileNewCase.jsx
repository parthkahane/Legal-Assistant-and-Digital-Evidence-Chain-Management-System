import { useState } from 'react';
import { motion } from 'framer-motion';
import { createCase } from '../../services/api';
import { CASE_TYPES } from '../../utils/constants';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const FileNewCase = () => {
  const [form, setForm] = useState({ title: '', description: '', type: 'criminal', priority: 'medium', plaintiff: '', defendant: '', courtName: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const u = (f) => (e) => setForm({...form, [f]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try { await createCase(form); toast.success('Case filed!'); navigate('/lawyer/cases'); }
    catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setLoading(false); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold">File New Case</h1>
      <div className="glass-card p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="form-label">Case Title</label><input className="form-input" value={form.title} onChange={u('title')} required placeholder="Enter case title" /></div>
          <div><label className="form-label">Description</label><textarea className="form-input" rows={4} value={form.description} onChange={u('description')} required placeholder="Detailed description" /></div>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="form-label">Case Type</label><select className="form-input" value={form.type} onChange={u('type')}>{CASE_TYPES.map(t=><option key={t.value} value={t.value}>{t.label}</option>)}</select></div>
            <div><label className="form-label">Priority</label><select className="form-input" value={form.priority} onChange={u('priority')}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option></select></div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="form-label">Plaintiff</label><input className="form-input" value={form.plaintiff} onChange={u('plaintiff')} placeholder="Plaintiff name" /></div>
            <div><label className="form-label">Defendant</label><input className="form-input" value={form.defendant} onChange={u('defendant')} placeholder="Defendant name" /></div>
          </div>
          <div><label className="form-label">Preferred Court</label><input className="form-input" value={form.courtName} onChange={u('courtName')} placeholder="Court name" /></div>
          <button type="submit" disabled={loading} className="btn btn-primary btn-lg">{loading?'Filing...':'File Case'}</button>
        </form>
      </div>
    </motion.div>
  );
};
export default FileNewCase;
