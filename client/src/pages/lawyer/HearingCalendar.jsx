import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getCalendarHearings } from '../../services/api';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const HearingCalendar = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCalendarHearings().then(({ data }) => { setEvents(data.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-2xl font-bold">Hearing Calendar</h1>
      <div className="glass-card p-6">
        <FullCalendar plugins={[dayGridPlugin]} initialView="dayGridMonth" events={events} headerToolbar={{ left: 'prev,next today', center: 'title', right: 'dayGridMonth,dayGridWeek' }} height="auto" />
      </div>
    </motion.div>
  );
};
export default HearingCalendar;
