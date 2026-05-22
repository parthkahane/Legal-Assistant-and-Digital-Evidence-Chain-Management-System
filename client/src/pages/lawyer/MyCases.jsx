import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import DataTable from '../../components/common/DataTable';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getCases } from '../../services/api';
import { formatDate, getStatusColor } from '../../utils/constants';

const MyCases = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const load = async () => { try { const { data } = await getCases({ search, limit: 50 }); setCases(data.data); } catch {} finally { setLoading(false); } };
    load();
  }, [search]);

  const cols = [
    { key: 'caseNumber', label: 'Case #' },
    { key: 'title', label: 'Title' },
    { key: 'type', label: 'Type', render: r => <span className="capitalize">{r.type}</span> },
    { key: 'status', label: 'Status', render: r => <span className={`badge ${getStatusColor(r.status)}`}>{r.status}</span> },
    { key: 'priority', label: 'Priority', render: r => <span className="capitalize">{r.priority}</span> },
    { key: 'assignedJudge', label: 'Judge', render: r => r.assignedJudge?.name || 'Unassigned' },
    { key: 'createdAt', label: 'Filed', render: r => formatDate(r.createdAt) },
  ];

  if (loading) return <LoadingSpinner />;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-2xl font-bold">My Cases</h1>
      <div className="glass-card p-4"><input className="form-input max-w-xs" placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} /></div>
      <DataTable columns={cols} data={cases} />
    </motion.div>
  );
};
export default MyCases;
