import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import DataTable from '../../components/common/DataTable';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getFIRs, updateFIR } from '../../services/api';
import { formatDate, getStatusColor } from '../../utils/constants';
import toast from 'react-hot-toast';

const InvestigationReports = () => {
  const [firs, setFirs] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => { try { const { data } = await getFIRs({ limit: 50 }); setFirs(data.data); } catch {} finally { setLoading(false); } };
  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    try { await updateFIR(id, { status }); toast.success('Status updated'); load(); } catch { toast.error('Failed'); }
  };

  const cols = [
    { key: 'firNumber', label: 'FIR #' },
    { key: 'complainantName', label: 'Complainant' },
    { key: 'description', label: 'Description', render: r => <span className="truncate max-w-[200px] block">{r.description}</span> },
    { key: 'status', label: 'Status', render: r => <span className={`badge ${getStatusColor(r.status)}`}>{r.status}</span> },
    { key: 'dateOfIncident', label: 'Incident', render: r => formatDate(r.dateOfIncident) },
    { key: 'actions', label: 'Actions', render: r => (
      <select className="form-input py-1 px-2 text-xs max-w-[160px]" value={r.status} onChange={e => updateStatus(r._id, e.target.value)}>
        <option value="registered">Registered</option>
        <option value="under-investigation">Under Investigation</option>
        <option value="chargesheet-filed">Chargesheet Filed</option>
        <option value="closed">Closed</option>
      </select>
    )},
  ];

  if (loading) return <LoadingSpinner />;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-2xl font-bold">Investigation Reports</h1>
      <DataTable columns={cols} data={firs} />
    </motion.div>
  );
};
export default InvestigationReports;
