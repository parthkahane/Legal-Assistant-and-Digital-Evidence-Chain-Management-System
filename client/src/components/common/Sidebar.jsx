import { NavLink, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaBalanceScale } from 'react-icons/fa';
import { FiHome, FiFileText, FiCalendar, FiShield, FiUpload, FiBell, FiUser, FiFolder, FiSearch, FiClipboard, FiBookOpen, FiUsers, FiDownload, FiX } from 'react-icons/fi';

const menuConfig = {
  judge: [
    { to: '/judge/dashboard', icon: FiHome, label: 'Dashboard' },
    { to: '/judge/cases', icon: FiFileText, label: 'All Cases' },
    { to: '/judge/hearings', icon: FiCalendar, label: 'Hearings' },
    { to: '/judge/evidence', icon: FiSearch, label: 'Evidence' },
    { to: '/judge/fir-reports', icon: FiClipboard, label: 'FIR Reports' },
    { to: '/judge/judgments', icon: FiBookOpen, label: 'Judgments' },
    { to: '/judge/notifications', icon: FiBell, label: 'Notifications' },
    { to: '/judge/profile', icon: FiUser, label: 'Profile' },
  ],
  lawyer: [
    { to: '/lawyer/dashboard', icon: FiHome, label: 'Dashboard' },
    { to: '/lawyer/file-case', icon: FiUpload, label: 'File New Case' },
    { to: '/lawyer/cases', icon: FiFolder, label: 'My Cases' },
    { to: '/lawyer/documents', icon: FiFileText, label: 'Documents' },
    { to: '/lawyer/calendar', icon: FiCalendar, label: 'Calendar' },
    { to: '/lawyer/judgments', icon: FiDownload, label: 'Judgments' },
    { to: '/lawyer/notifications', icon: FiBell, label: 'Notifications' },
    { to: '/lawyer/clients', icon: FiUsers, label: 'Clients' },
  ],
  police: [
    { to: '/police/dashboard', icon: FiHome, label: 'Dashboard' },
    { to: '/police/fir-upload', icon: FiUpload, label: 'File FIR' },
    { to: '/police/investigations', icon: FiClipboard, label: 'Investigations' },
    { to: '/police/evidence', icon: FiShield, label: 'Evidence' },
    { to: '/police/cases', icon: FiFolder, label: 'Assigned Cases' },
    { to: '/police/status', icon: FiSearch, label: 'Status' },
    { to: '/police/notifications', icon: FiBell, label: 'Notifications' },
  ],
};

const Sidebar = ({ isOpen, mobileOpen, onClose }) => {
  const { user } = useSelector((s) => s.auth);
  const items = menuConfig[user?.role] || [];

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onClose} />}

      <aside className={`sidebar fixed top-0 left-0 h-full z-50 flex flex-col transition-all duration-300
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
        ${isOpen ? 'w-64' : 'w-20'}`}>

        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-indigo-900/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0">
              <FaBalanceScale className="text-white text-lg" />
            </div>
            {isOpen && <span className="text-lg font-bold text-white">SmartCourt</span>}
          </div>
          <button onClick={onClose} className="md:hidden text-white"><FiX size={20} /></button>
        </div>

        {/* User info */}
        {isOpen && (
          <div className="px-5 py-4 border-b border-indigo-900/30">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="truncate">
                <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
                <p className="text-xs text-indigo-300 capitalize">{user?.role}</p>
              </div>
            </div>
          </div>
        )}

        {/* Nav items */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {items.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={onClose}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''} ${!isOpen ? 'justify-center px-0' : ''}`}>
              <item.icon size={20} className="shrink-0" />
              {isOpen && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Version */}
        {isOpen && (
          <div className="px-5 py-4 border-t border-indigo-900/30">
            <p className="text-xs text-indigo-400">SmartCourt v1.0</p>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
