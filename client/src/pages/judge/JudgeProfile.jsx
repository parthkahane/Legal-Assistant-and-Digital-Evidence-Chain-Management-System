import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile } from '../../services/api';
import { updateUser } from '../../redux/slices/authSlice';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const JudgeProfile = () => {
  const { user } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', specialization: user?.specialization || '', experience: user?.experience || 0, courtName: user?.courtName || '' });
  const [loading, setLoading] = useState(false);
  const u = (f) => (e) => setForm({...form, [f]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try { const { data } = await updateProfile(form); dispatch(updateUser(data.data)); toast.success('Profile updated'); }
    catch { toast.error('Failed'); } finally { setLoading(false); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold">Profile Settings</h1>
      <div className="glass-card p-6">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-2xl">{user?.name?.charAt(0)}</div>
          <div><h2 className="text-xl font-bold">{user?.name}</h2><p className="text-[var(--text-muted)]">{user?.email}</p><span className="badge badge-active capitalize">{user?.role}</span></div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="form-label">Name</label><input className="form-input" value={form.name} onChange={u('name')} /></div>
            <div><label className="form-label">Phone</label><input className="form-input" value={form.phone} onChange={u('phone')} /></div>
            <div><label className="form-label">Specialization</label><input className="form-input" value={form.specialization} onChange={u('specialization')} /></div>
            <div><label className="form-label">Experience (years)</label><input type="number" className="form-input" value={form.experience} onChange={u('experience')} /></div>
            <div className="md:col-span-2"><label className="form-label">Court Name</label><input className="form-input" value={form.courtName} onChange={u('courtName')} /></div>
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary">{loading?'Saving...':'Save Changes'}</button>
        </form>
      </div>
    </motion.div>
  );
};
export default JudgeProfile;
