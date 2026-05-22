import { useState } from 'react';
import { Link } from 'react-router-dom';
import { forgotPassword } from '../../services/api';
import { motion } from 'framer-motion';
import { FaBalanceScale } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try { await forgotPassword({ email }); setSent(true); toast.success('Reset link sent!'); }
    catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
        <div className="glass-card p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4"><FaBalanceScale className="text-white text-xl" /></div>
          <h1 className="text-2xl font-bold mb-2">Forgot Password</h1>
          {sent ? (
            <div><p className="text-[var(--text-muted)] mb-4">Check your email for reset link.</p><Link to="/login" className="btn btn-primary">Back to Login</Link></div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 mt-4 text-left">
              <div><label className="form-label">Email</label><input type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
              <button type="submit" disabled={loading} className="btn btn-primary w-full">{loading ? 'Sending...' : 'Send Reset Link'}</button>
              <p className="text-center text-sm text-[var(--text-muted)]"><Link to="/login" className="text-indigo-500">Back to Login</Link></p>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};
export default ForgotPasswordPage;
