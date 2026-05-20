import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
    const isActive = (path) => location.pathname === path;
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
    return (_jsxs(motion.div, { initial: false, animate: { width: isCollapsed ? '80px' : '280px' }, transition: { duration: 0.3, ease: 'easeInOut' }, className: "hidden md:flex h-screen glass-dark fixed left-0 top-0 z-50 border-r border-dark-border flex-col", children: [_jsxs("div", { className: "flex items-center justify-between p-4 h-20 border-b border-dark-border", children: [!isCollapsed && _jsx("h1", { className: "text-xl font-bold text-accent", children: "VanBan" }), _jsx("button", { onClick: () => setIsCollapsed(!isCollapsed), className: "btn-ghost p-2 rounded-lg hover:bg-dark-border", children: isCollapsed ? _jsx(ChevronRight, { size: 20 }) : _jsx(ChevronLeft, { size: 20 }) })] }), _jsx("nav", { className: "flex-1 px-3 py-6 space-y-2 overflow-y-auto", children: navItems.map((item) => (_jsxs(Link, { to: item.path, className: `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${isActive(item.path)
                        ? 'bg-accent text-white'
                        : 'text-gray-400 hover:text-white hover:bg-dark-border'}`, title: isCollapsed ? item.label : '', children: [_jsx(item.icon, { size: 20, className: "flex-shrink-0" }), !isCollapsed && _jsx("span", { className: "font-medium", children: item.label })] }, item.path))) }), _jsxs("div", { className: "border-t border-dark-border p-4 space-y-3", children: [_jsxs("button", { onClick: toggleTheme, className: "btn-ghost w-full flex items-center justify-center p-2 rounded-lg hover:bg-dark-border", title: "Toggle theme", children: [isDark ? _jsx(Sun, { size: 20 }) : _jsx(Moon, { size: 20 }), !isCollapsed && _jsx("span", { className: "ml-2 text-sm", children: isDark ? 'Light' : 'Dark' })] }), !isCollapsed && (_jsxs("div", { className: "px-3 py-3 bg-dark-border rounded-lg", children: [_jsx("p", { className: "text-sm font-medium text-white truncate", children: user?.username }), _jsx("p", { className: "text-xs text-gray-400 truncate", children: user?.email })] })), _jsxs("button", { onClick: logout, className: "btn-ghost w-full flex items-center justify-center p-2 rounded-lg hover:bg-danger hover:bg-opacity-20 text-gray-400 hover:text-danger", title: "Logout", children: [_jsx(LogOut, { size: 20 }), !isCollapsed && _jsx("span", { className: "ml-2 text-sm", children: "Logout" })] })] })] }));
};
