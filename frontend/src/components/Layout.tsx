import { ReactNode, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { NotificationBell } from './NotificationBell';
import { CommandPalette } from './CommandPalette';
import { CheatsheetModal } from './CheatsheetModal';
import { useThemeStore } from '../store/themeStore';
import { useUIStore } from '../store/uiStore';
import { Search, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const { isDark } = useThemeStore();
  const { isPaletteOpen, openPalette, openCheatsheet, closeCheatsheet } = useUIStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const activeTag = (document.activeElement?.tagName || '').toLowerCase();
      const isTyping = activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select';

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openPalette();
      }

      if (!isTyping) {
        if (event.key.toLowerCase() === 'p') {
          navigate('/projects');
        }
        if (event.key.toLowerCase() === 'n' && location.pathname.startsWith('/project/')) {
          window.dispatchEvent(new CustomEvent('shortcut:new-task'));
        }
        if (event.key === '?') {
          event.preventDefault();
          openCheatsheet();
        }
      }

      if (event.key === 'Escape') {
        closeCheatsheet();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaletteOpen, location.pathname, navigate, openPalette, openCheatsheet, closeCheatsheet]);

  const navItems = [
    { label: 'Dashboard', path: '/', icon: <Search size={18} /> },
    { label: 'Projects', path: '/projects', icon: <Search size={18} /> },
    { label: 'My Tasks', path: '/my-tasks', icon: <Search size={18} /> },
    { label: 'Team', path: '/team', icon: <Search size={18} /> },
    { label: 'Settings', path: '/settings', icon: <Search size={18} /> },
  ];

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="bg-white dark:bg-dark-bg min-h-screen text-gray-900 dark:text-gray-100 flex">
        <Sidebar />
        <main className="flex-1 md:ml-80 transition-all duration-300 w-full overflow-x-hidden">
          <div className="sticky top-0 z-40 bg-white/90 dark:bg-dark-bg/90 backdrop-blur-xl border-b border-gray-200 dark:border-dark-border">
            <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-8">
              <button
                onClick={openPalette}
                className="hidden md:flex items-center gap-2 px-4 py-2 rounded-2xl border border-gray-200 dark:border-dark-border bg-gray-100 dark:bg-dark-card text-gray-700 dark:text-gray-200 hover:border-accent hover:text-accent transition-all"
              >
                <Search size={16} />
                Search (Cmd+K)
              </button>
              <div className="flex items-center gap-3 ml-auto">
                <button
                  onClick={openPalette}
                  className="md:hidden p-2 rounded-xl bg-gray-100 dark:bg-dark-card hover:bg-gray-200 dark:hover:bg-dark-border transition-colors"
                >
                  <Search size={18} className="text-gray-600 dark:text-gray-300" />
                </button>
                <button
                  onClick={openCheatsheet}
                  className="hidden md:flex items-center gap-2 px-4 py-2 rounded-2xl border border-gray-200 dark:border-dark-border bg-gray-100 dark:bg-dark-card text-gray-700 dark:text-gray-200 hover:border-accent hover:text-accent transition-all"
                >
                  <HelpCircle size={16} /> Shortcuts
                </button>
                <NotificationBell />
              </div>
            </div>
          </div>

          <div className="min-h-[calc(100vh-72px)] pb-24 md:pb-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {children}
            </motion.div>
          </div>

          <CommandPalette />
          <CheatsheetModal />

          <div className="fixed bottom-0 left-0 right-0 md:hidden bg-white dark:bg-dark-card border-t border-gray-200 dark:border-dark-border shadow-xl z-40">
            <div className="flex justify-around items-center py-2">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`flex flex-col items-center gap-1 text-xs ${
                    location.pathname === item.path ? 'text-accent' : 'text-gray-600 dark:text-gray-500'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
