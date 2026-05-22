import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import DashboardCard from '../../components/common/DashboardCard';
import DataTable from '../../components/common/DataTable';
import LineChart from '../../components/charts/LineChart';
import DoughnutChart from '../../components/charts/DoughnutChart';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getCaseStats, getCases } from '../../services/api';
import { FiFileText, FiCheckCircle, FiClock, FiCalendar } from 'react-icons/fi';
import { formatDate, getStatusColor, MONTHS } from '../../utils/constants';

const LawyerDashboard = () => {
  const [stats, setStats] = useState(null);
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [s, c] = await Promise.all([getCaseStats(), getCases({ limit: 5 })]);
        setStats(s.data.data); setCases(c.data.data);
      } catch {} finally { setLoading(false); }
    };
    load();
  }, []);

  if (loading) return <LoadingSpinner />;

  const lineData = {
    labels: MONTHS, datasets: [{
      label: 'Cases Filed', data: MONTHS.map((_, i) => stats?.monthlyData?.find(m => m._id === i + 1)?.count || 0),
      borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.1)', fill: true,
    }],
  };

  const typeData = {
    labels: (stats?.typeData || []).map(t => t._id),
    datasets: [{ data: (stats?.typeData || []).map(t => t.count), backgroundColor: ['#6366f1','#10b981','#f59e0b','#ef4444','#8b5cf6','#06b6d4'] }],
  };

  const cols = [
    { key: 'caseNumber', label: 'Case #' },
    { key: 'title', label: 'Title' },
    { key: 'status', label: 'Status', render: r => <span className={`badge ${getStatusColor(r.status)}`}>{r.status}</span> },
    { key: 'createdAt', label: 'Filed', render: r => formatDate(r.createdAt) },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div><h1 className="text-2xl font-bold">Lawyer Dashboard</h1><p className="text-[var(--text-muted)] text-sm">Your case overview.</p></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard title="Filed Cases" value={stats?.total || 0} icon={FiFileText} color="indigo" />
        <DashboardCard title="Approved" value={stats?.active || 0} icon={FiCheckCircle} color="emerald" />
        <DashboardCard title="Pending" value={stats?.pending || 0} icon={FiClock} color="amber" />
        <DashboardCard title="In Hearing" value={stats?.hearing || 0} icon={FiCalendar} color="purple" />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-card p-6"><LineChart data={lineData} title="Filing Trends" /></div>
        <div className="glass-card p-6"><DoughnutChart data={typeData} title="Case Types" /></div>
      </div>
      <div><h2 className="text-lg font-bold mb-4">Recent Cases</h2><DataTable columns={cols} data={cases} /></div>
    </motion.div>
  );
};
export default LawyerDashboard;
