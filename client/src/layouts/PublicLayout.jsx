import { Outlet } from 'react-router-dom';
import { Link, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../redux/slices/themeSlice';
import { motion } from 'framer-motion';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { FaBalanceScale } from 'react-icons/fa';
import { useState } from 'react';

const PublicLayout = () => {
  const { darkMode } = useSelector((s) => s.theme);
  const { isAuthenticated, user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/contact', label: 'Contact' },
  ];

  const getDashboardLink = () => {
    if (!user) return '/login';
    return `/${user.role}/dashboard`;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-dark-900/80 border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <FaBalanceScale className="text-white text-lg" />
              </div>
              <span className="text-xl font-bold gradient-text">SmartCourt</span>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to}
                  className={`text-sm font-medium transition-colors ${location.pathname === link.to ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400'}`}>
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-4">
              <button onClick={() => dispatch(toggleTheme())} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                {darkMode ? <FiSun className="text-yellow-400 text-lg" /> : <FiMoon className="text-gray-600 text-lg" />}
              </button>
              {isAuthenticated ? (
                <Link to={getDashboardLink()} className="btn btn-primary btn-sm">Dashboard</Link>
              ) : (
                <>
                  <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
                  <Link to="/select-role" className="btn btn-primary btn-sm">Get Started</Link>
                </>
              )}
            </div>

            {/* Mobile */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2">
              {menuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white dark:bg-dark-800 border-t border-gray-200 dark:border-gray-700 px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}
                className="block py-2 text-sm font-medium text-gray-700 dark:text-gray-300">{link.label}</Link>
            ))}
            <div className="flex gap-3 pt-3 border-t border-gray-200 dark:border-gray-700">
              <Link to="/login" className="btn btn-outline btn-sm flex-1">Login</Link>
              <Link to="/select-role" className="btn btn-primary btn-sm flex-1">Get Started</Link>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Main content */}
      <main className="flex-1 pt-16">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-dark-900 text-gray-400 py-10 sm:py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0">
                  <FaBalanceScale className="text-white text-lg" />
                </div>
                <span className="text-xl font-bold text-white">SmartCourt</span>
              </div>
              <p className="text-sm leading-relaxed">Digital judiciary management platform for modern courts.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm sm:text-base">Quick Links</h4>
              <div className="space-y-2.5 text-sm">
                <Link to="/about" className="block hover:text-indigo-400 transition-colors">About Us</Link>
                <Link to="/services" className="block hover:text-indigo-400 transition-colors">Services</Link>
                <Link to="/contact" className="block hover:text-indigo-400 transition-colors">Contact</Link>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm sm:text-base">Portals</h4>
              <div className="space-y-2.5 text-sm">
                <Link to="/select-role" className="block hover:text-indigo-400 transition-colors">Judge Portal</Link>
                <Link to="/select-role" className="block hover:text-indigo-400 transition-colors">Lawyer Portal</Link>
                <Link to="/select-role" className="block hover:text-indigo-400 transition-colors">Police Portal</Link>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm sm:text-base">Contact</h4>
              <div className="space-y-2.5 text-sm">
                <p>New Delhi, India</p>
                <p>support@smartcourt.in</p>
                <p>+91 11-2345-6789</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm">
            &copy; {new Date().getFullYear()} SmartCourt. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
