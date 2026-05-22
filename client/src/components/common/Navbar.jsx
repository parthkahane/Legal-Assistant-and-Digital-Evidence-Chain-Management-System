import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toggleTheme } from '../../redux/slices/themeSlice';
import { logout } from '../../redux/slices/authSlice';
import { FiSun, FiMoon, FiBell, FiMenu, FiLogOut, FiSearch } from 'react-icons/fi';
import { useState } from 'react';

const Navbar = ({ onToggleSidebar, onMobileToggle }) => {
  const { darkMode } = useSelector((s) => s.theme);
  const { user } = useSelector((s) => s.auth);
  const { unreadCount } = useSelector((s) => s.notifications);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-6 bg-[var(--bg-secondary)] border-b border-[var(--border-color)] shrink-0">
      <div className="flex items-center gap-4">
        <button onClick={onMobileToggle} className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
          <FiMenu size={20} />
        </button>
        <button onClick={onToggleSidebar} className="hidden md:block p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
          <FiMenu size={20} />
        </button>
        {/* Search */}
        <div className="hidden sm:flex items-center gap-2 bg-[var(--bg-primary)] rounded-lg px-4 py-2 w-64">
          <FiSearch className="text-[var(--text-muted)]" size={16} />
          <input type="text" placeholder="Search..." className="bg-transparent text-sm outline-none flex-1 text-[var(--text-primary)]" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button onClick={() => dispatch(toggleTheme())} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          {darkMode ? <FiSun className="text-yellow-400" size={18} /> : <FiMoon className="text-gray-600" size={18} />}
        </button>

        <button onClick={() => navigate(`/${user?.role}/notifications`)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 relative">
          <FiBell size={18} />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">{unreadCount}</span>
          )}
        </button>

        <div className="relative">
          <button onClick={() => setShowDropdown(!showDropdown)} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <span className="hidden sm:block text-sm font-medium">{user?.name}</span>
          </button>

          {showDropdown && (
            <div className="absolute right-0 top-12 w-48 glass-card py-2 z-50">
              <button onClick={() => { navigate(`/${user?.role}/profile`); setShowDropdown(false); }}
                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800">Profile</button>
              <button onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-2">
                <FiLogOut size={14} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
