import { motion } from 'framer-motion';

const DashboardCard = ({ title, value, icon: Icon, color = 'indigo', trend, trendValue }) => {
  const colorMap = {
    indigo: 'from-indigo-500 to-indigo-600',
    emerald: 'from-emerald-500 to-emerald-600',
    amber: 'from-amber-500 to-amber-600',
    rose: 'from-rose-500 to-rose-600',
    purple: 'from-purple-500 to-purple-600',
    cyan: 'from-cyan-500 to-cyan-600',
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[var(--text-muted)] mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-[var(--text-primary)]">{value}</h3>
          {trend && (
            <p className={`text-xs mt-2 font-medium ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
              {trend === 'up' ? '↑' : '↓'} {trendValue}
            </p>
          )}
        </div>
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${colorMap[color]} flex items-center justify-center shadow-lg`}>
          {Icon && <Icon className="text-white text-2xl" />}
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardCard;
