import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { useState } from 'react';
import toast from 'react-hot-toast';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const handleSubmit = (e) => { e.preventDefault(); toast.success('Message sent successfully!'); setForm({ name: '', email: '', message: '' }); };

  return (
    <div className="page-container">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Contact <span className="gradient-text">Us</span></h1>
          <p className="text-[var(--text-muted)] text-sm sm:text-base">Get in touch with our team.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="space-y-6 sm:space-y-8">
              {[
                { icon: FiMail, title: 'Email', value: 'support@smartcourt.in' },
                { icon: FiPhone, title: 'Phone', value: '+91 11-2345-6789' },
                { icon: FiMapPin, title: 'Address', value: 'Supreme Court Complex, New Delhi, India' },
              ].map((c, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                    <c.icon className="text-indigo-500 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm sm:text-base">{c.title}</h3>
                    <p className="text-sm text-[var(--text-muted)]">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.form initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} onSubmit={handleSubmit} className="glass-card p-6 sm:p-8 space-y-4">
            <div>
              <label className="form-label">Name</label>
              <input className="form-input" placeholder="Your full name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required />
            </div>
            <div>
              <label className="form-label">Email</label>
              <input type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} required />
            </div>
            <div>
              <label className="form-label">Message</label>
              <textarea className="form-input" rows={4} placeholder="Write your message..." value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} required />
            </div>
            <button type="submit" className="btn btn-primary w-full">Send Message</button>
          </motion.form>
        </div>
      </div>
    </div>
  );
};
export default ContactPage;
