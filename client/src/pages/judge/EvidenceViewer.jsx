import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import DataTable from '../../components/common/DataTable';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getEvidence, verifyEvidence } from '../../services/api';
import { formatDate } from '../../utils/constants';
import { FiCheckCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';

const EvidenceViewer = () => {
  const [evidence, setEvidence] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try { const { data } = await getEvidence({ limit: 50 }); setEvidence(data.data); } catch (e) { console.error(e); } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const handleVerify = async (id) => {
    try { await verifyEvidence(id); toast.success('Evidence verified'); load(); } catch { toast.error('Failed'); }
  };

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'caseId', label: 'Case', render: r => r.caseId?.caseNumber || 'N/A' },
    { key: 'fileType', label: 'Type', render: r => <span className="capitalize">{r.fileType}</span> },
    { key: 'uploadedBy', label: 'Uploaded By', render: r => r.uploadedBy?.name || 'N/A' },
    { key: 'isVerified', label: 'Verified', render: r => r.isVerified ? <span className="text-emerald-500 font-medium">✓ Verified</span> : <span className="text-amber-500">Pending</span> },
    { key: 'createdAt', label: 'Date', render: r => formatDate(r.createdAt) },
    { key: 'actions', label: 'Actions', render: r => (
      <div className="flex gap-2">
        {r.fileUrl && <a href={r.fileUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline">View</a>}
        {!r.isVerified && <button onClick={() => handleVerify(r._id)} className="btn btn-sm btn-success"><FiCheckCircle size={14} /> Verify</button>}
      </div>
    )},
  ];

  if (loading) return <LoadingSpinner />;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-2xl font-bold">Evidence Viewer</h1>
      <DataTable columns={columns} data={evidence} />
    </motion.div>
  );
};
export default EvidenceViewer;
