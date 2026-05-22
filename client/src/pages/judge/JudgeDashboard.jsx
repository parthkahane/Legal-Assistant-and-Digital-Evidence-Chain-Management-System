import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import DashboardCard from '../../components/common/DashboardCard';
import DataTable from '../../components/common/DataTable';
import BarChart from '../../components/charts/BarChart';
import DoughnutChart from '../../components/charts/DoughnutChart';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getCaseStats, getCases, getTodayHearings, getUserStats } from '../../services/api';
import { FiFileText, FiClock, FiCheckCircle, FiCalendar, FiUsers, FiSearch } from 'react-icons/fi';
import { formatDate, getStatusColor, MONTHS } from '../../utils/constants';

const JudgeDashboard = () => {
  const [stats, setStats] = useState(null);
  const [cases, setCases] = useState([]);
  const [todayH, setTodayH] = useState({ count: 0 });
  const [userStats, setUserStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [s, c, t, u] = await Promise.all([getCaseStats(), getCases({ limit: 5 }), getTodayHearings(), getUserStats()]);
        setStats(s.data.data);
        setCases(c.data.data);
        setTodayH(t.data.data);
        setUserStats(u.data.data);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  if (loading) return <LoadingSpinner />;

  const barData = {
    labels: MONTHS, datasets: [{
      label: 'Cases', data: MONTHS.map((_, i) => stats?.monthlyData?.find(m => m._id === i + 1)?.count || 0),
      backgroundColor: 'rgba(99,102,241,0.6)', borderRadius: 6,
    }],
  };

  const doughnutData = {
    labels: ['Pending', 'Active', 'Closed', 'Rejected'], datasets: [{
      data: [stats?.pending || 0, stats?.active || 0, stats?.closed || 0, stats?.rejected || 0],
      backgroundColor: ['#f59e0b', '#3b82f6', '#10b981', '#ef4444'],
    }],
  };

  const columns = [
    { key: 'caseNumber', label: 'Case #' },
    { key: 'title', label: 'Title' },
    { key: 'type', label: 'Type', render: (r) => <span className="capitalize">{r.type}</span> },
    { key: 'status', label: 'Status', render: (r) => <span className={`badge ${getStatusColor(r.status)}`}>{r.status}</span> },
    { key: 'createdAt', label: 'Filed', render: (r) => formatDate(r.createdAt) },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div><h1 className="text-2xl font-bold">Judge Dashboard</h1><p className="text-[var(--text-muted)] text-sm">Welcome back! Here's your overview.</p></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <DashboardCard title="Total Cases" value={stats?.total || 0} icon={FiFileText} color="indigo" />
        <DashboardCard title="Pending" value={stats?.pending || 0} icon={FiClock} color="amber" />
        <DashboardCard title="Closed" value={stats?.closed || 0} icon={FiCheckCircle} color="emerald" />
        <DashboardCard title="Today's Hearings" value={todayH?.count || 0} icon={FiCalendar} color="purple" />
        <DashboardCard title="Active Lawyers" value={userStats?.lawyers || 0} icon={FiUsers} color="cyan" />
        <DashboardCard title="Investigations" value={userStats?.police || 0} icon={FiSearch} color="rose" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-card p-6"><BarChart data={barData} title="Cases by Month" /></div>
        <div className="glass-card p-6"><DoughnutChart data={doughnutData} title="Case Status" /></div>
      </div>

      <div><h2 className="text-lg font-bold mb-4">Recent Cases</h2><DataTable columns={columns} data={cases} /></div>
    </motion.div>
  );
};
export default JudgeDashboard;
