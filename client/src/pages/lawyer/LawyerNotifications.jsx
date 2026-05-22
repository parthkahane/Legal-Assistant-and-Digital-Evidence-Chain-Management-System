import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getNotifications, markNotificationRead, markAllNotificationsRead } from '../../services/api';
import { formatDateTime } from '../../utils/constants';
import { FiBell, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';

const LawyerNotifications = () => {
  const [notifs, setNotifs] = useState([]);
  const load = async () => { try { const { data } = await getNotifications({}); setNotifs(data.data); } catch {} };
  useEffect(() => { load(); }, []);
  const markRead = async (id) => { await markNotificationRead(id); load(); };
  const markAll = async () => { await markAllNotificationsRead(); toast.success('Done'); load(); };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Notifications</h1>
        <button onClick={markAll} className="btn btn-outline btn-sm"><FiCheck size={14}/> Mark All</button>
      </div>
      <div className="space-y-3">
        {notifs.length === 0 ? <div className="glass-card p-8 text-center text-[var(--text-muted)]">No notifications</div> :
          notifs.map(n => (
            <div key={n._id} className={`glass-card p-4 flex items-start gap-4 cursor-pointer ${!n.isRead?'border-l-4 border-indigo-500':'opacity-70'}`} onClick={()=>markRead(n._id)}>
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0"><FiBell className="text-indigo-500"/></div>
              <div className="flex-1"><h3 className="font-semibold text-sm">{n.title}</h3><p className="text-sm text-[var(--text-muted)]">{n.message}</p><p className="text-xs text-[var(--text-muted)] mt-1">{formatDateTime(n.createdAt)}</p></div>
            </div>
          ))
        }
      </div>
    </motion.div>
  );
};
export default LawyerNotifications;
