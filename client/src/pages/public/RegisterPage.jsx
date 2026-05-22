import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../../redux/slices/authSlice';
import { registerUser } from '../../services/api';
import { motion } from 'framer-motion';
import { FaBalanceScale } from 'react-icons/fa';
import toast from 'react-hot-toast';

const RegisterPage = () => {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: searchParams.get('role') || 'lawyer', phone: '', barId: '', courtName: '', badgeNumber: '', station: '', specialization: '' });
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const u = (f) => (e) => setForm({ ...form, [f]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    setLoading(true);
    try {
      const { data } = await registerUser(form);
      dispatch(loginSuccess(data.data));
      toast.success('Registration successful!');
      navigate(`/${data.data.user.role}/dashboard`);
    } catch (err) { toast.error(err.response?.data?.message || 'Registration failed'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center page-container px-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-lg">
        <div className="glass-card p-6 sm:p-8">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-3">
              <FaBalanceScale className="text-white text-xl" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold">Create Account</h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Register as <span className="capitalize text-indigo-500 font-medium">{form.role}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Selector */}
            <div className="grid grid-cols-3 gap-2">
              {['judge', 'lawyer', 'police'].map((r) => (
                <button key={r} type="button" onClick={() => setForm({ ...form, role: r })}
                  className={`py-2.5 rounded-lg text-sm font-medium capitalize transition-all ${
                    form.role === r
                      ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/20'
                      : 'bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:bg-indigo-50 dark:hover:bg-indigo-900/20'
                  }`}>{r}</button>
              ))}
            </div>

            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="form-label">Full Name</label>
                <input className="form-input" placeholder="Enter full name" value={form.name} onChange={u('name')} required />
              </div>
              <div>
                <label className="form-label">Phone</label>
                <input className="form-input" placeholder="Phone number" value={form.phone} onChange={u('phone')} />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="form-label">Email</label>
              <input type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={u('email')} required />
            </div>

            {/* Role-specific fields */}
            {form.role === 'lawyer' && (
              <div>
                <label className="form-label">Bar Council ID</label>
                <input className="form-input" placeholder="Enter Bar ID" value={form.barId} onChange={u('barId')} />
              </div>
            )}
            {form.role === 'judge' && (
              <div>
                <label className="form-label">Court Name</label>
                <input className="form-input" placeholder="Enter court name" value={form.courtName} onChange={u('courtName')} />
              </div>
            )}
            {form.role === 'police' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Badge Number</label>
                  <input className="form-input" placeholder="Badge #" value={form.badgeNumber} onChange={u('badgeNumber')} />
                </div>
                <div>
                  <label className="form-label">Station</label>
                  <input className="form-input" placeholder="Station name" value={form.station} onChange={u('station')} />
                </div>
              </div>
            )}

            {/* Specialization */}
            <div>
              <label className="form-label">Specialization</label>
              <input className="form-input" placeholder="e.g. Criminal Law, Civil Law" value={form.specialization} onChange={u('specialization')} />
            </div>

            {/* Passwords */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="form-label">Password</label>
                <input type="password" className="form-input" placeholder="Min 6 characters" value={form.password} onChange={u('password')} required minLength={6} />
              </div>
              <div>
                <label className="form-label">Confirm Password</label>
                <input type="password" className="form-input" placeholder="Re-enter password" value={form.confirmPassword} onChange={u('confirmPassword')} required />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary w-full btn-lg">
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center mt-5 text-sm text-[var(--text-muted)]">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-500 font-medium hover:text-indigo-400">Sign In</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
export default RegisterPage;
