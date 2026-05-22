import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import DataTable from '../../components/common/DataTable';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getCases } from '../../services/api';
import { formatDate, getStatusColor } from '../../utils/constants';

const AssignedCases = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { getCases({ limit: 50 }).then(({ data }) => { setCases(data.data); setLoading(false); }).catch(() => setLoading(false)); }, []);

  const cols = [
    { key: 'caseNumber', label: 'Case #' },
    { key: 'title', label: 'Title' },
    { key: 'type', label: 'Type', render: r => <span className="capitalize">{r.type}</span> },
    { key: 'status', label: 'Status', render: r => <span className={`badge ${getStatusColor(r.status)}`}>{r.status}</span> },
    { key: 'assignedJudge', label: 'Judge', render: r => r.assignedJudge?.name || 'N/A' },
    { key: 'createdAt', label: 'Date', render: r => formatDate(r.createdAt) },
  ];

  if (loading) return <LoadingSpinner />;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-2xl font-bold">Assigned Cases</h1>
      <DataTable columns={cols} data={cases} />
    </motion.div>
  );
};
export default AssignedCases;
