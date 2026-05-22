import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBalanceScale, FaGavel, FaShieldAlt, FaUserTie } from 'react-icons/fa';
import { FiArrowRight, FiCheckCircle, FiLock, FiClock, FiGlobe } from 'react-icons/fi';

const LandingPage = () => {
  const features = [
    { icon: FiLock, title: 'Secure & Encrypted', desc: 'End-to-end encryption with JWT authentication and role-based access control.' },
    { icon: FiClock, title: 'Real-Time Updates', desc: 'Instant notifications and live case status updates via WebSocket.' },
    { icon: FiGlobe, title: 'Cloud-Based', desc: 'Access from anywhere with cloud-hosted infrastructure and file storage.' },
    { icon: FiCheckCircle, title: 'Digital Evidence', desc: 'Secure evidence management with verification and audit trails.' },
  ];

  const stats = [
    { value: '10K+', label: 'Cases Managed' },
    { value: '500+', label: 'Court Officials' },
    { value: '99.9%', label: 'Uptime' },
    { value: '50+', label: 'Courts Connected' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="gradient-bg min-h-[100vh] flex items-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full blur-[120px]" />
        </div>
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-2 mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse shrink-0" />
                <span className="text-indigo-300 text-sm font-medium">Digital Justice Platform</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-[1.1]">
                Smart Court <br />
                <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Management System</span>
              </h1>
              <p className="text-base sm:text-lg text-gray-300 mb-8 max-w-xl leading-relaxed">
                A comprehensive digital judiciary platform for managing court cases, hearings, evidence, and legal proceedings with real-time collaboration.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/select-role" className="btn btn-primary btn-lg group">
                  Get Started <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/about" className="btn btn-lg bg-white/10 text-white border border-white/20 hover:bg-white/20">Learn More</Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:flex justify-center items-center">
              <div className="relative">
                <div className="w-72 h-72 xl:w-80 xl:h-80 rounded-3xl bg-gradient-to-br from-indigo-600/20 to-purple-600/20 backdrop-blur-xl border border-white/10 flex items-center justify-center">
                  <FaBalanceScale className="text-7xl xl:text-8xl text-indigo-400 glow-pulse" />
                </div>
                <div className="absolute -top-4 -right-4 w-16 h-16 xl:w-20 xl:h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg animate-bounce" style={{ animationDuration: '3s' }}>
                  <FaGavel className="text-xl xl:text-2xl text-white" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 xl:w-20 xl:h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg animate-bounce" style={{ animationDuration: '4s' }}>
                  <FaShieldAlt className="text-xl xl:text-2xl text-white" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 sm:py-16 bg-[var(--bg-secondary)] border-y border-[var(--border-color)]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-1">{stat.value}</h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-20 bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">Powerful Features</h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-2xl mx-auto">Everything you need to manage court proceedings digitally.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass-card p-6 text-center hover:border-indigo-500/30 transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center mx-auto mb-4">
                  <f.icon className="text-indigo-500 text-2xl" />
                </div>
                <h3 className="text-base sm:text-lg font-bold mb-2">{f.title}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portals */}
      <section className="py-16 sm:py-20 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">Three Powerful Portals</h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)]">Tailored dashboards for every role in the justice system.</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              { icon: FaGavel, title: 'Judge Portal', desc: 'Manage cases, schedule hearings, review evidence, and deliver judgments.', color: 'from-indigo-500 to-indigo-600' },
              { icon: FaUserTie, title: 'Lawyer Portal', desc: 'File cases, upload documents, track progress, and manage clients.', color: 'from-emerald-500 to-emerald-600' },
              { icon: FaShieldAlt, title: 'Police Portal', desc: 'Register FIRs, upload evidence, submit investigation reports.', color: 'from-amber-500 to-amber-600' },
            ].map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="glass-card p-6 sm:p-8 text-center group">
                <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center mx-auto mb-5 sm:mb-6 group-hover:scale-110 transition-transform`}>
                  <p.icon className="text-xl sm:text-2xl text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">{p.title}</h3>
                <p className="text-sm text-[var(--text-muted)] mb-5 sm:mb-6 leading-relaxed">{p.desc}</p>
                <Link to="/select-role" className="text-indigo-500 text-sm font-medium hover:text-indigo-400 inline-flex items-center gap-1">
                  Access Portal <FiArrowRight />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 gradient-bg">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6">Ready to Digitize Your Court?</h2>
          <p className="text-sm sm:text-base text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto">Join the digital justice revolution. Streamline your court proceedings today.</p>
          <Link to="/select-role" className="btn btn-lg bg-white text-indigo-600 font-bold hover:bg-gray-100">Get Started Now</Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
