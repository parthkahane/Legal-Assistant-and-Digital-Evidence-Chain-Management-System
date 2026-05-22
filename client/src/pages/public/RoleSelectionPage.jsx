import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGavel, FaUserTie, FaShieldAlt } from 'react-icons/fa';

const roles = [
  { role: 'judge', icon: FaGavel, title: 'Judge', desc: 'Manage cases, schedule hearings, review evidence, and deliver judgments.', color: 'from-indigo-500 to-indigo-600', features: ['View all cases', 'Schedule hearings', 'Upload judgments', 'Review evidence'] },
  { role: 'lawyer', icon: FaUserTie, title: 'Lawyer', desc: 'File cases, upload documents, track progress, and manage clients.', color: 'from-emerald-500 to-emerald-600', features: ['File new cases', 'Upload documents', 'Track hearings', 'Manage clients'] },
  { role: 'police', icon: FaShieldAlt, title: 'Police', desc: 'Register FIRs, upload evidence, manage investigations.', color: 'from-amber-500 to-amber-600', features: ['File FIRs', 'Upload evidence', 'Investigation reports', 'Track cases'] },
];

const RoleSelectionPage = () => (
  <div className="min-h-[calc(100vh-4rem)] flex items-center page-container">
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12 sm:mb-16">
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">Select Your <span className="gradient-text">Role</span></h1>
        <p className="text-[var(--text-muted)] text-sm sm:text-base">Choose your role to get started with the platform.</p>
      </motion.div>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
        {roles.map((r, i) => (
          <motion.div key={r.role} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}
            className="glass-card p-6 sm:p-8 text-center group hover:border-indigo-500/30 flex flex-col">
            <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br ${r.color} flex items-center justify-center mx-auto mb-5 sm:mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
              <r.icon className="text-2xl sm:text-3xl text-white" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">{r.title}</h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mb-5 sm:mb-6 leading-relaxed">{r.desc}</p>
            <ul className="text-xs sm:text-sm text-[var(--text-secondary)] space-y-2 mb-6 sm:mb-8 text-left px-2">
              {r.features.map((f, j) => (
                <li key={j} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Link to={`/register?role=${r.role}`} className="btn btn-primary w-full mt-auto">Register as {r.title}</Link>
          </motion.div>
        ))}
      </div>
      <p className="text-center mt-8 text-sm text-[var(--text-muted)]">Already have an account? <Link to="/login" className="text-indigo-500 font-medium hover:text-indigo-400">Login here</Link></p>
    </div>
  </div>
);
export default RoleSelectionPage;
