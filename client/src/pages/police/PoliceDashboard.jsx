import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import DashboardCard from '../../components/common/DashboardCard';
import DataTable from '../../components/common/DataTable';
import BarChart from '../../components/charts/BarChart';
import DoughnutChart from '../../components/charts/DoughnutChart';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getFIRStats, getFIRs, getEvidenceStats } from '../../services/api';
import { FiFileText, FiSearch, FiClock, FiShield } from 'react-icons/fi';
import { formatDate, getStatusColor, MONTHS } from '../../utils/constants';

const PoliceDashboard = () => {
  const [stats, setStats] = useState(null);
  const [evStats, setEvStats] = useState(null);
  const [firs, setFirs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [s, f, e] = await Promise.all([getFIRStats(), getFIRs({ limit: 5 }), getEvidenceStats()]);
        setStats(s.data.data); setFirs(f.data.data); setEvStats(e.data.data);
      } catch {} finally { setLoading(false); }
    };
    load();
  }, []);

  if (loading) return <LoadingSpinner />;

  const barData = {
    labels: MONTHS, datasets: [{ label: 'FIRs', data: MONTHS.map((_, i) => stats?.monthlyData?.find(m => m._id === i + 1)?.count || 0), backgroundColor: 'rgba(245,158,11,0.6)', borderRadius: 6 }],
  };
  const doughnutData = {
    labels: ['Registered', 'Under Investigation', 'Chargesheet Filed', 'Closed'],
    datasets: [{ data: [stats?.registered || 0, stats?.underInvestigation || 0, stats?.chargesheetFiled || 0, stats?.closed || 0], backgroundColor: ['#f59e0b', '#3b82f6', '#8b5cf6', '#10b981'] }],
  };
  const cols = [
    { key: 'firNumber', label: 'FIR #' },
    { key: 'complainantName', label: 'Complainant' },
    { key: 'status', label: 'Status', render: r => <span className={`badge ${getStatusColor(r.status)}`}>{r.status}</span> },
    { key: 'dateOfIncident', label: 'Incident', render: r => formatDate(r.dateOfIncident) },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div><h1 className="text-2xl font-bold">Police Dashboard</h1><p className="text-[var(--text-muted)] text-sm">Investigation overview.</p></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard title="FIR Records" value={stats?.total || 0} icon={FiFileText} color="amber" />
        <DashboardCard title="Active Investigations" value={stats?.underInvestigation || 0} icon={FiSearch} color="indigo" />
        <DashboardCard title="Pending Reports" value={stats?.registered || 0} icon={FiClock} color="rose" />
        <DashboardCard title="Evidence Uploaded" value={evStats?.total || 0} icon={FiShield} color="emerald" />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-card p-6"><BarChart data={barData} title="FIRs by Month" /></div>
        <div className="glass-card p-6"><DoughnutChart data={doughnutData} title="Investigation Status" /></div>
      </div>
      <div><h2 className="text-lg font-bold mb-4">Recent FIRs</h2><DataTable columns={cols} data={firs} /></div>
    </motion.div>
  );
};
export default PoliceDashboard;
