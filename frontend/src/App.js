import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store/authStore';
import { useThemeStore } from './store/themeStore';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import ProjectBoard from './pages/ProjectBoard';
import ProjectsPage from './pages/ProjectsPage';
import MyTasksPage from './pages/MyTasksPage';
import TeamPage from './pages/TeamPage';
import SettingsPage from './pages/SettingsPage';
import Login from './pages/Login';
import Register from './pages/Register';
import { useEffect } from 'react';
function App() {
    const { token } = useAuthStore();
    const { isDark } = useThemeStore();
    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        }
        else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);
    return (_jsx("div", { className: isDark ? 'dark' : '', children: _jsx("div", { className: "bg-white dark:bg-dark-bg min-h-screen text-gray-900 dark:text-gray-100 transition-colors duration-300", children: _jsxs(Router, { children: [_jsx(Toaster, { position: "top-right" }), _jsxs(Routes, { children: [_jsx(Route, { path: "/login", element: _jsx(Login, {}) }), _jsx(Route, { path: "/register", element: _jsx(Register, {}) }), _jsx(Route, { path: "/", element: token ? (_jsx(Layout, { children: _jsx(Dashboard, {}) })) : (_jsx(Navigate, { to: "/login" })) }), _jsx(Route, { path: "/projects", element: token ? (_jsx(Layout, { children: _jsx(ProjectsPage, {}) })) : (_jsx(Navigate, { to: "/login" })) }), _jsx(Route, { path: "/my-tasks", element: token ? (_jsx(Layout, { children: _jsx(MyTasksPage, {}) })) : (_jsx(Navigate, { to: "/login" })) }), _jsx(Route, { path: "/team", element: token ? (_jsx(Layout, { children: _jsx(TeamPage, {}) })) : (_jsx(Navigate, { to: "/login" })) }), _jsx(Route, { path: "/settings", element: token ? (_jsx(Layout, { children: _jsx(SettingsPage, {}) })) : (_jsx(Navigate, { to: "/login" })) }), _jsx(Route, { path: "/project/:id", element: token ? (_jsx(Layout, { children: _jsx(ProjectBoard, {}) })) : (_jsx(Navigate, { to: "/login" })) })] })] }) }) }));
}
export default App;
