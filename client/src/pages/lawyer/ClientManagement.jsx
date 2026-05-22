import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiUser, FiMail, FiPhone } from 'react-icons/fi';
import toast from 'react-hot-toast';

const ClientManagement = () => {
  const [clients, setClients] = useState([
    { id: 1, name: 'Rajesh Kumar', email: 'rajesh@email.com', phone: '+91 98765 43210', cases: 3 },
    { id: 2, name: 'Priya Sharma', email: 'priya@email.com', phone: '+91 87654 32109', cases: 1 },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const u = (f) => (e) => setForm({...form, [f]: e.target.value});

  const addClient = (e) => {
    e.preventDefault();
    setClients([...clients, { ...form, id: Date.now(), cases: 0 }]);
    setForm({ name: '', email: '', phone: '' }); setShowForm(false);
    toast.success('Client added');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Client Management</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn btn-primary"><FiPlus /> Add Client</button>
      </div>
      {showForm && (
        <div className="glass-card p-6">
          <form onSubmit={addClient} className="grid md:grid-cols-4 gap-4 items-end">
            <div><label className="form-label">Name</label><input className="form-input" value={form.name} onChange={u('name')} required /></div>
            <div><label className="form-label">Email</label><input type="email" className="form-input" value={form.email} onChange={u('email')} required /></div>
            <div><label className="form-label">Phone</label><input className="form-input" value={form.phone} onChange={u('phone')} /></div>
            <button type="submit" className="btn btn-primary">Add</button>
          </form>
        </div>
      )}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {clients.map(c => (
          <div key={c.id} className="glass-card p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold">{c.name.charAt(0)}</div>
              <div><h3 className="font-bold">{c.name}</h3><p className="text-sm text-[var(--text-muted)]">{c.cases} cases</p></div>
            </div>
            <div className="space-y-2 text-sm text-[var(--text-secondary)]">
              <div className="flex items-center gap-2"><FiMail size={14}/> {c.email}</div>
              <div className="flex items-center gap-2"><FiPhone size={14}/> {c.phone}</div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
export default ClientManagement;
