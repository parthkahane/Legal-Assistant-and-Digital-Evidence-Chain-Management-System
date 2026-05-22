import { motion } from 'framer-motion';
import { FaBalanceScale, FaUsers, FaShieldAlt, FaChartLine } from 'react-icons/fa';

const AboutPage = () => (
  <div className="page-container">
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12 sm:mb-16">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">About <span className="gradient-text">SmartCourt</span></h1>
        <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-sm sm:text-base">Transforming the judicial system with technology.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center mb-16 sm:mb-20">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <h2 className="text-xl sm:text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-[var(--text-secondary)] mb-4 text-sm sm:text-base leading-relaxed">SmartCourt is a digital judiciary management platform designed to streamline court operations, enhance transparency, and improve access to justice.</p>
          <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed">Built with cutting-edge MERN stack technology, our platform serves judges, lawyers, and police officers with dedicated portals tailored to their specific needs.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-2 gap-4">
          {[
            { icon: FaBalanceScale, label: 'Digital Justice', value: '24/7' },
            { icon: FaUsers, label: 'Users Served', value: '5000+' },
            { icon: FaShieldAlt, label: 'Data Security', value: '100%' },
            { icon: FaChartLine, label: 'Efficiency Gain', value: '60%' },
          ].map((s, i) => (
            <div key={i} className="glass-card p-5 sm:p-6 text-center">
              <s.icon className="text-2xl sm:text-3xl text-indigo-500 mx-auto mb-3" />
              <h3 className="text-xl sm:text-2xl font-bold">{s.value}</h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="glass-card p-6 sm:p-8 md:p-12">
        <h2 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-center">Our Values</h2>
        <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
          {[
            { title: 'Transparency', desc: 'Every action is logged and auditable, ensuring complete transparency in judicial proceedings.' },
            { title: 'Efficiency', desc: 'Automate routine tasks, reduce paperwork, and speed up case resolution with digital workflows.' },
            { title: 'Accessibility', desc: 'Cloud-based platform accessible from any device, making justice available to everyone, everywhere.' },
          ].map((v, i) => (
            <div key={i} className="text-center">
              <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-indigo-500">{i + 1}</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold mb-2">{v.title}</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default AboutPage;
