import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getFIRs } from '../../services/api';
import { getStatusColor, formatDate } from '../../utils/constants';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const InvestigationStatus = () => {
  const [firs, setFirs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { getFIRs({ limit: 50 }).then(({ data }) => { setFirs(data.data); setLoading(false); }).catch(() => setLoading(false)); }, []);

  if (loading) return <LoadingSpinner />;

  const statusGroups = { registered: [], 'under-investigation': [], 'chargesheet-filed': [], closed: [] };
  firs.forEach(f => { if (statusGroups[f.status]) statusGroups[f.status].push(f); });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-2xl font-bold">Investigation Status</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(statusGroups).map(([status, items]) => (
          <div key={status} className="glass-card p-4">
            <h3 className="font-bold mb-3 capitalize flex items-center gap-2">
              <span className={`badge ${getStatusColor(status)}`}>{status.replace(/-/g, ' ')}</span>
              <span className="text-sm text-[var(--text-muted)]">({items.length})</span>
            </h3>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {items.map(f => (
                <div key={f._id} className="p-3 rounded-lg bg-[var(--bg-primary)] text-sm">
                  <p className="font-medium">{f.firNumber}</p>
                  <p className="text-[var(--text-muted)] text-xs">{f.complainantName} · {formatDate(f.dateOfIncident)}</p>
                </div>
              ))}
              {items.length === 0 && <p className="text-sm text-[var(--text-muted)]">None</p>}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
export default InvestigationStatus;
