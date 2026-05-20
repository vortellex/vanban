import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Home, FolderOpen, CheckSquare, Users, Settings, LogOut, Moon, Sun } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';
import { useAuthStore } from '../store/authStore';
import { motion } from 'framer-motion';

export const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const { isDark, toggleTheme } = useThemeStore();
  const { user, logout } = useAuthStore();

  const navItems = [
    { icon: Home, label: 'Dashboard', path: '/' },
    { icon: FolderOpen, label: 'Projects', path: '/projects' },
    { icon: CheckSquare, label: 'My Tasks', path: '/my-tasks' },
    { icon: Users, label: 'Team', path: '/team' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsCollapsed(true);
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <motion.div
      initial={false}
      animate={{ width: isCollapsed ? '80px' : '280px' }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="hidden md:flex h-screen glass-dark fixed left-0 top-0 z-50 border-r border-gray-200 dark:border-dark-border flex-col"
    >
      {/* Logo / Header */}
      <div className="flex items-center justify-between p-4 h-20 border-b border-gray-200 dark:border-dark-border">
        {!isCollapsed && <h1 className="text-xl font-bold text-accent">VanBan</h1>}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="btn-ghost p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-dark-border text-gray-700 dark:text-gray-300"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
              isActive(item.path)
                ? 'bg-accent text-white'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-dark-border'
            }`}
            title={isCollapsed ? item.label : ''}
          >
            <item.icon size={20} className="flex-shrink-0" />
            {!isCollapsed && <span className="font-medium">{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="border-t border-gray-200 dark:border-dark-border p-4 space-y-3">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="btn-ghost w-full flex items-center justify-center p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-dark-border text-gray-700 dark:text-gray-300"
          title="Toggle theme"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
          {!isCollapsed && <span className="ml-2 text-sm">{isDark ? 'Light' : 'Dark'}</span>}
        </button>

        {/* User Profile */}
        {!isCollapsed && (
          <div className="px-3 py-3 bg-gray-100 dark:bg-dark-border rounded-lg">
            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{user?.username}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{user?.email}</p>
          </div>
        )}

        {/* Logout */}
        <button
          onClick={logout}
          className="btn-ghost w-full flex items-center justify-center p-2 rounded-lg hover:bg-red-100 dark:hover:bg-danger/20 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-danger"
          title="Logout"
        >
          <LogOut size={20} />
          {!isCollapsed && <span className="ml-2 text-sm">Logout</span>}
        </button>
      </div>
    </motion.div>
  );
};
