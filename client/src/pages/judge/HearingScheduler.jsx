import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Modal from '../../components/common/Modal';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getHearings, getCalendarHearings, createHearing, getCases } from '../../services/api';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import toast from 'react-hot-toast';

const HearingScheduler = () => {
  const [events, setEvents] = useState([]);
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ caseId: '', title: '', date: '', time: '10:00', courtRoom: 'Court Room 1', agenda: '' });

  useEffect(() => {
    const load = async () => {
      try {
        const [e, c] = await Promise.all([getCalendarHearings(), getCases({ limit: 100 })]);
        setEvents(e.data.data); setCases(c.data.data);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createHearing(form);
      toast.success('Hearing scheduled!');
      setShowModal(false);
      const { data } = await getCalendarHearings();
      setEvents(data.data);
    } catch (err) { toast.error('Failed to schedule'); }
  };

  if (loading) return <LoadingSpinner />;
  const u = (f) => (e) => setForm({...form, [f]: e.target.value});

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Hearing Scheduler</h1>
        <button onClick={() => setShowModal(true)} className="btn btn-primary">+ Schedule Hearing</button>
      </div>
      <div className="glass-card p-6">
        <FullCalendar plugins={[dayGridPlugin, interactionPlugin]} initialView="dayGridMonth" events={events} headerToolbar={{ left: 'prev,next today', center: 'title', right: 'dayGridMonth,dayGridWeek' }} height="auto" />
      </div>
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Schedule Hearing">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="form-label">Case</label><select className="form-input" value={form.caseId} onChange={u('caseId')} required><option value="">Select Case</option>{cases.map(c=><option key={c._id} value={c._id}>{c.caseNumber} - {c.title}</option>)}</select></div>
          <div><label className="form-label">Title</label><input className="form-input" value={form.title} onChange={u('title')} required /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Date</label><input type="date" className="form-input" value={form.date} onChange={u('date')} required /></div>
            <div><label className="form-label">Time</label><input type="time" className="form-input" value={form.time} onChange={u('time')} required /></div>
          </div>
          <div><label className="form-label">Court Room</label><input className="form-input" value={form.courtRoom} onChange={u('courtRoom')} /></div>
          <div><label className="form-label">Agenda</label><textarea className="form-input" rows={3} value={form.agenda} onChange={u('agenda')} /></div>
          <button type="submit" className="btn btn-primary w-full">Schedule</button>
        </form>
      </Modal>
    </motion.div>
  );
};
export default HearingScheduler;
