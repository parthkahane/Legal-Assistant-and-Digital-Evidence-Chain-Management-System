import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure } from '../../redux/slices/authSlice';
import { loginUser } from '../../services/api';
import { motion } from 'framer-motion';
import { FaBalanceScale } from 'react-icons/fa';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(loginStart());
    try {
      const { data } = await loginUser(form);
      dispatch(loginSuccess(data.data));
      toast.success('Login successful!');
      navigate(`/${data.data.user.role}/dashboard`);
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed';
      dispatch(loginFailure(msg));
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center page-container px-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
        <div className="glass-card p-6 sm:p-8">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
              <FaBalanceScale className="text-white text-xl sm:text-2xl" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold">Welcome Back</h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">Sign in to your account</p>
          </div>

          {error && <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-3 rounded-lg text-sm mb-4 text-center">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="form-label">Email</label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" size={16} />
                <input type="email" className="form-input !pl-11" placeholder="Enter your email" value={form.email}
                  onChange={(e) => setForm({...form, email: e.target.value})} required />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="form-label">Password</label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" size={16} />
                <input type={showPassword ? 'text' : 'password'} className="form-input !pl-11 !pr-11" placeholder="Enter your password"
                  value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} required />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors">
                  {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>

            {/* Options */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-[var(--border-color)] text-indigo-500 accent-indigo-500" />
                <span className="text-[var(--text-secondary)]">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-indigo-500 hover:text-indigo-400 font-medium">Forgot password?</Link>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary w-full btn-lg">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center mt-6 text-sm text-[var(--text-muted)]">
            Don&apos;t have an account?{' '}
            <Link to="/select-role" className="text-indigo-500 font-medium hover:text-indigo-400">Register</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
export default LoginPage;
