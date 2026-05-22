import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import DataTable from '../../components/common/DataTable';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getFIRs } from '../../services/api';
import { formatDate, getStatusColor } from '../../utils/constants';

const FIRReports = () => {
  const [firs, setFirs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const load = async () => {
      try { const { data } = await getFIRs({ search, limit: 50 }); setFirs(data.data); } catch (e) { console.error(e); } finally { setLoading(false); }
    };
    load();
  }, [search]);

  const columns = [
    { key: 'firNumber', label: 'FIR #' },
    { key: 'complainantName', label: 'Complainant' },
    { key: 'status', label: 'Status', render: r => <span className={`badge ${getStatusColor(r.status)}`}>{r.status}</span> },
    { key: 'filedBy', label: 'Filed By', render: r => r.filedBy?.name || 'N/A' },
    { key: 'dateOfIncident', label: 'Incident Date', render: r => formatDate(r.dateOfIncident) },
    { key: 'createdAt', label: 'Filed Date', render: r => formatDate(r.createdAt) },
  ];

  if (loading) return <LoadingSpinner />;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-2xl font-bold">FIR Reports</h1>
      <div className="glass-card p-4"><input className="form-input max-w-xs" placeholder="Search FIRs..." value={search} onChange={e=>setSearch(e.target.value)} /></div>
      <DataTable columns={columns} data={firs} />
    </motion.div>
  );
};
export default FIRReports;
