import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { Mail, Lock, Sun, Moon } from 'lucide-react';
function Login() {
    const navigate = useNavigate();
    const { setToken, setUser } = useAuthStore();
    const { isDark, toggleTheme } = useThemeStore();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        }
        else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await authAPI.login(email, password);
            setToken(response.data.token);
            setUser(response.data.user);
            toast.success('Login successful!');
            navigate('/');
        }
        catch (error) {
            toast.error(error.response?.data?.message || 'Login failed');
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx("div", { className: isDark ? 'dark' : '', children: _jsxs("div", { className: "min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-gray-100 dark:from-dark-bg dark:to-dark-card", children: [_jsx("button", { onClick: toggleTheme, className: "fixed top-6 right-6 p-3 rounded-lg bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border hover:shadow-lg transition-all duration-300", children: isDark ? _jsx(Sun, { size: 20, className: "text-yellow-400" }) : _jsx(Moon, { size: 20, className: "text-gray-600" }) }), _jsxs(motion.div, { className: "w-full max-w-md", initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4 }, children: [_jsxs("div", { className: "card-glass dark:glass-dark rounded-2xl p-8", children: [_jsxs("div", { className: "text-center mb-8", children: [_jsx(motion.div, { className: "inline-block mb-4", initial: { scale: 0 }, animate: { scale: 1 }, transition: { delay: 0.2, type: 'spring' }, children: _jsx("div", { className: "w-12 h-12 bg-gradient-to-br from-accent to-accent-light rounded-lg flex items-center justify-center text-white text-2xl font-bold", children: "V" }) }), _jsx("h1", { className: "text-3xl font-bold text-gray-900 dark:text-white mb-2", children: "VanBan" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400", children: "Collaborative Project Management" })] }), _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2", children: "Email" }), _jsxs("div", { className: "relative", children: [_jsx(Mail, { size: 18, className: "absolute left-3 top-3 text-gray-400" }), _jsx("input", { type: "email", value: email, onChange: (e) => setEmail(e.target.value), required: true, placeholder: "you@example.com", className: "w-full pl-10 pr-4 py-3 bg-white dark:bg-dark-border/50 border border-gray-200 dark:border-dark-border rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2", children: "Password" }), _jsxs("div", { className: "relative", children: [_jsx(Lock, { size: 18, className: "absolute left-3 top-3 text-gray-400" }), _jsx("input", { type: "password", value: password, onChange: (e) => setPassword(e.target.value), required: true, placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", className: "w-full pl-10 pr-4 py-3 bg-white dark:bg-dark-border/50 border border-gray-200 dark:border-dark-border rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent transition-all" })] })] }), _jsx(motion.button, { type: "submit", disabled: loading, whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 }, className: "w-full btn-primary font-semibold py-3 mt-6", children: loading ? (_jsxs("span", { className: "flex items-center justify-center gap-2", children: [_jsx("div", { className: "animate-spin rounded-full h-4 w-4 border-t-2 border-white" }), "Logging in..."] })) : ('Login') })] }), _jsxs("div", { className: "my-6 relative", children: [_jsx("div", { className: "absolute inset-0 flex items-center", children: _jsx("div", { className: "w-full border-t border-gray-300 dark:border-dark-border" }) }), _jsx("div", { className: "relative flex justify-center text-sm", children: _jsx("span", { className: "px-2 bg-white dark:bg-dark-card text-gray-600 dark:text-gray-400", children: "or" }) })] }), _jsxs("p", { className: "text-center text-gray-600 dark:text-gray-400", children: ["Don't have an account?", ' ', _jsx(Link, { to: "/register", className: "text-accent hover:text-accent-light font-semibold transition-colors", children: "Sign up" })] })] }), _jsx("div", { className: "mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg text-center text-sm", children: _jsxs("p", { className: "text-gray-700 dark:text-gray-300", children: ["Demo: ", _jsx("span", { className: "font-mono text-accent", children: "test@example.com" }), " / ", _jsx("span", { className: "font-mono text-accent", children: "password" })] }) })] })] }) }));
}
export default Login;
