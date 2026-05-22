import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getCases, approveCase } from '../../services/api';
import { formatDate, getStatusColor, CASE_TYPES, CASE_STATUSES } from '../../utils/constants';
import { FiFilter, FiCheck, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const AllCases = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await getCases({ search, status: statusFilter, type: typeFilter, page, limit: 10 });
      setCases(data.data); setPagination(data.pagination);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, [search, statusFilter, typeFilter, page]);

  const handleApprove = async (id, action) => {
    try {
      await approveCase(id, { action });
      toast.success(`Case ${action}d`);
      setSelected(null); load();
    } catch (e) { toast.error('Failed'); }
  };

  const columns = [
    { key: 'caseNumber', label: 'Case #' },
    { key: 'title', label: 'Title' },
    { key: 'type', label: 'Type', render: r => <span className="capitalize">{r.type}</span> },
    { key: 'status', label: 'Status', render: r => <span className={`badge ${getStatusColor(r.status)}`}>{r.status}</span> },
    { key: 'filedBy', label: 'Filed By', render: r => r.filedBy?.name || 'N/A' },
    { key: 'createdAt', label: 'Date', render: r => formatDate(r.createdAt) },
    { key: 'actions', label: 'Actions', render: r => (
      <div className="flex gap-2">
        {r.status === 'pending' && <>
          <button onClick={(e) => { e.stopPropagation(); handleApprove(r._id, 'approve'); }} className="btn btn-sm btn-success"><FiCheck size={14} /></button>
          <button onClick={(e) => { e.stopPropagation(); handleApprove(r._id, 'reject'); }} className="btn btn-sm btn-danger"><FiX size={14} /></button>
        </>}
        <button onClick={(e) => { e.stopPropagation(); setSelected(r); }} className="btn btn-sm btn-outline">View</button>
      </div>
    )},
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-2xl font-bold">All Cases</h1>
      <div className="glass-card p-4 flex flex-wrap gap-3 items-center">
        <input className="form-input max-w-xs" placeholder="Search cases..." value={search} onChange={e=>setSearch(e.target.value)} />
        <select className="form-input max-w-[150px]" value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          {CASE_STATUSES.map(s=><option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
        <select className="form-input max-w-[150px]" value={typeFilter} onChange={e=>setTypeFilter(e.target.value)}>
          <option value="">All Types</option>
          {CASE_TYPES.map(t=><option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>
      {loading ? <LoadingSpinner /> : <DataTable columns={columns} data={cases} />}
      {pagination.pages > 1 && (
        <div className="flex justify-center gap-2">
          {Array.from({ length: pagination.pages }, (_, i) => (
            <button key={i} onClick={() => setPage(i+1)} className={`w-10 h-10 rounded-lg text-sm font-medium ${page===i+1?'bg-indigo-500 text-white':'bg-[var(--bg-card)] text-[var(--text-secondary)]'}`}>{i+1}</button>
          ))}
        </div>
      )}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.caseNumber || 'Case Details'} size="lg">
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="form-label">Title</label><p className="font-medium">{selected.title}</p></div>
              <div><label className="form-label">Type</label><p className="capitalize">{selected.type}</p></div>
              <div><label className="form-label">Status</label><span className={`badge ${getStatusColor(selected.status)}`}>{selected.status}</span></div>
              <div><label className="form-label">Priority</label><p className="capitalize">{selected.priority}</p></div>
              <div><label className="form-label">Filed By</label><p>{selected.filedBy?.name}</p></div>
              <div><label className="form-label">Filed Date</label><p>{formatDate(selected.createdAt)}</p></div>
            </div>
            <div><label className="form-label">Description</label><p className="text-sm text-[var(--text-secondary)]">{selected.description}</p></div>
          </div>
        )}
      </Modal>
    </motion.div>
  );
};
export default AllCases;
