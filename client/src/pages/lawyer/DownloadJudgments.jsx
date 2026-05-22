import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import DataTable from '../../components/common/DataTable';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getJudgments } from '../../services/api';
import { formatDate } from '../../utils/constants';

const DownloadJudgments = () => {
  const [judgments, setJudgments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { getJudgments({}).then(({ data }) => { setJudgments(data.data); setLoading(false); }).catch(() => setLoading(false)); }, []);

  const cols = [
    { key: 'title', label: 'Title' },
    { key: 'caseId', label: 'Case', render: r => r.caseId?.caseNumber || 'N/A' },
    { key: 'verdict', label: 'Verdict', render: r => <span className="capitalize font-medium">{r.verdict}</span> },
    { key: 'judge', label: 'Judge', render: r => r.judge?.name || 'N/A' },
    { key: 'pronouncedDate', label: 'Date', render: r => formatDate(r.pronouncedDate) },
    { key: 'actions', label: '', render: r => r.fileUrl ? <a href={r.fileUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary">Download</a> : <span className="text-[var(--text-muted)] text-sm">No file</span> },
  ];

  if (loading) return <LoadingSpinner />;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-2xl font-bold">Download Judgments</h1>
      <DataTable columns={cols} data={judgments} />
    </motion.div>
  );
};
export default DownloadJudgments;
