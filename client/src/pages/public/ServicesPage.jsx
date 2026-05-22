import { motion } from 'framer-motion';
import { FiFileText, FiCalendar, FiUploadCloud, FiBell, FiShield, FiSearch, FiBarChart2, FiUsers } from 'react-icons/fi';

const services = [
  { icon: FiFileText, title: 'Case Management', desc: 'Digital filing, tracking, and management of court cases with timeline history.' },
  { icon: FiCalendar, title: 'Hearing Scheduling', desc: 'Automated hearing calendar with notifications and rescheduling capabilities.' },
  { icon: FiUploadCloud, title: 'Digital Evidence', desc: 'Secure upload, storage, and verification of evidence with cloud backup.' },
  { icon: FiBell, title: 'Real-Time Notifications', desc: 'Instant updates on case status changes, hearing schedules, and new filings.' },
  { icon: FiShield, title: 'FIR Management', desc: 'Digital FIR registration, tracking, and linking to court cases.' },
  { icon: FiSearch, title: 'Advanced Search', desc: 'Powerful search across cases, FIRs, and evidence with filters.' },
  { icon: FiBarChart2, title: 'Analytics Dashboard', desc: 'Visual insights and statistics for better decision-making.' },
  { icon: FiUsers, title: 'Multi-Role Access', desc: 'Dedicated portals for judges, lawyers, and police with role-based access.' },
];

const ServicesPage = () => (
  <div className="page-container">
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12 sm:mb-16">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">Our <span className="gradient-text">Services</span></h1>
        <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-sm sm:text-base">Comprehensive digital solutions for modern judiciary.</p>
      </motion.div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {services.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="glass-card p-5 sm:p-6 hover:border-indigo-500/30 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4">
              <s.icon className="text-indigo-500 text-xl" />
            </div>
            <h3 className="font-bold text-sm sm:text-base mb-2">{s.title}</h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);
export default ServicesPage;
