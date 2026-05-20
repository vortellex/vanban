import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { NotificationBell } from './NotificationBell';
import { CommandPalette } from './CommandPalette';
import { CheatsheetModal } from './CheatsheetModal';
import { useThemeStore } from '../store/themeStore';
import { useUIStore } from '../store/uiStore';
import { Search, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';
export const Layout = ({ children }) => {
    const { isDark } = useThemeStore();
    const { isPaletteOpen, openPalette, openCheatsheet, closeCheatsheet } = useUIStore();
    const navigate = useNavigate();
    const location = useLocation();
    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        }
        else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);
    useEffect(() => {
        const handleKeyDown = (event) => {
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
        { label: 'Dashboard', path: '/', icon: _jsx(Search, { size: 18 }) },
        { label: 'Projects', path: '/projects', icon: _jsx(Search, { size: 18 }) },
        { label: 'My Tasks', path: '/my-tasks', icon: _jsx(Search, { size: 18 }) },
        { label: 'Team', path: '/team', icon: _jsx(Search, { size: 18 }) },
        { label: 'Settings', path: '/settings', icon: _jsx(Search, { size: 18 }) },
    ];
    return (_jsx("div", { className: isDark ? 'dark' : '', children: _jsxs("div", { className: "bg-white dark:bg-dark-bg min-h-screen text-gray-900 dark:text-gray-100 flex", children: [_jsx(Sidebar, {}), _jsxs("main", { className: "flex-1 md:ml-80 transition-all duration-300 w-full overflow-x-hidden", children: [_jsx("div", { className: "sticky top-0 z-40 bg-white/80 dark:bg-dark-bg/90 backdrop-blur-xl border-b border-dark-border", children: _jsxs("div", { className: "flex items-center justify-between gap-3 px-4 py-3 md:px-8", children: [_jsxs("button", { onClick: openPalette, className: "hidden md:flex items-center gap-2 px-4 py-2 rounded-2xl border border-gray-200 dark:border-dark-border bg-gray-100 dark:bg-dark-card text-gray-700 dark:text-gray-200 hover:border-accent hover:text-accent transition-all", children: [_jsx(Search, { size: 16 }), "Search (Cmd+K)"] }), _jsxs("div", { className: "flex items-center gap-3 ml-auto", children: [_jsx("button", { onClick: openPalette, className: "md:hidden p-2 rounded-xl bg-dark-card hover:bg-dark-border transition-colors", children: _jsx(Search, { size: 18, className: "text-gray-300" }) }), _jsxs("button", { onClick: openCheatsheet, className: "hidden md:flex items-center gap-2 px-4 py-2 rounded-2xl border border-gray-200 dark:border-dark-border bg-gray-100 dark:bg-dark-card text-gray-700 dark:text-gray-200 hover:border-accent hover:text-accent transition-all", children: [_jsx(HelpCircle, { size: 16 }), " Shortcuts"] }), _jsx(NotificationBell, {})] })] }) }), _jsx("div", { className: "min-h-[calc(100vh-72px)] pb-24 md:pb-12", children: _jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 }, children: children }) }), _jsx(CommandPalette, {}), _jsx(CheatsheetModal, {}), _jsx("div", { className: "fixed bottom-0 left-0 right-0 md:hidden bg-dark-card border-t border-dark-border shadow-xl z-40", children: _jsx("div", { className: "flex justify-around items-center py-2", children: navItems.map((item) => (_jsxs("button", { onClick: () => navigate(item.path), className: `flex flex-col items-center gap-1 text-xs text-gray-400 ${location.pathname === item.path ? 'text-accent' : 'text-gray-500'}`, children: [item.icon, _jsx("span", { children: item.label })] }, item.path))) }) })] })] }) }));
};
