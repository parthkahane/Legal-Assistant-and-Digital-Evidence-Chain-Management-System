import { useState } from 'react';
import { motion } from 'framer-motion';
import { createFIR } from '../../services/api';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const FIRUpload = () => {
  const [form, setForm] = useState({ complainantName: '', complainantContact: '', respondentName: '', description: '', sections: '', location: '', dateOfIncident: '', investigationOfficer: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const u = (f) => (e) => setForm({...form, [f]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      const data = { ...form, sections: form.sections.split(',').map(s => s.trim()).filter(Boolean) };
      await createFIR(data); toast.success('FIR registered!'); navigate('/police/investigations');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setLoading(false); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold">Register FIR</h1>
      <div className="glass-card p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="form-label">Complainant Name</label><input className="form-input" value={form.complainantName} onChange={u('complainantName')} required /></div>
            <div><label className="form-label">Contact</label><input className="form-input" value={form.complainantContact} onChange={u('complainantContact')} /></div>
          </div>
          <div><label className="form-label">Respondent Name</label><input className="form-input" value={form.respondentName} onChange={u('respondentName')} /></div>
          <div><label className="form-label">Description</label><textarea className="form-input" rows={4} value={form.description} onChange={u('description')} required /></div>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="form-label">IPC Sections (comma-separated)</label><input className="form-input" value={form.sections} onChange={u('sections')} placeholder="302, 307" /></div>
            <div><label className="form-label">Location</label><input className="form-input" value={form.location} onChange={u('location')} /></div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="form-label">Date of Incident</label><input type="date" className="form-input" value={form.dateOfIncident} onChange={u('dateOfIncident')} required /></div>
            <div><label className="form-label">Investigation Officer</label><input className="form-input" value={form.investigationOfficer} onChange={u('investigationOfficer')} /></div>
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary btn-lg">{loading ? 'Registering...' : 'Register FIR'}</button>
        </form>
      </div>
    </motion.div>
  );
};
export default FIRUpload;
