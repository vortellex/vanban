import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useThemeStore } from '../store/themeStore';
import { useAuthStore } from '../store/authStore';
import { Moon, Sun, Bell, User } from 'lucide-react';
import { motion } from 'framer-motion';
export default function SettingsPage() {
    const { isDark, toggleTheme } = useThemeStore();
    const { user } = useAuthStore();
    const settingsSections = [
        {
            title: 'Appearance',
            icon: isDark ? Moon : Sun,
            items: [
                {
                    label: 'Dark Mode',
                    description: 'Use dark theme across the app',
                    toggle: isDark,
                    onChange: toggleTheme,
                },
            ],
        },
        {
            title: 'Notifications',
            icon: Bell,
            items: [
                {
                    label: 'Task Assigned',
                    description: 'Notify when a task is assigned to me',
                    toggle: true,
                },
                {
                    label: 'Comments',
                    description: 'Notify when someone comments on my task',
                    toggle: true,
                },
            ],
        },
        {
            title: 'Account',
            icon: User,
            items: [
                {
                    label: 'Username',
                    value: user?.username,
                    readonly: true,
                },
                {
                    label: 'Email',
                    value: user?.email,
                    readonly: true,
                },
            ],
        },
    ];
    return (_jsxs("div", { className: "p-8", children: [_jsxs("div", { className: "mb-8", children: [_jsx("h1", { className: "text-4xl font-bold text-gray-900 dark:text-white mb-2", children: "Settings" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400", children: "Manage your account and preferences" })] }), _jsx(motion.div, { className: "space-y-6 max-w-2xl", initial: { opacity: 0 }, animate: { opacity: 1 }, children: settingsSections.map((section, sectionIdx) => {
                    const Icon = section.icon;
                    return (_jsxs(motion.div, { className: "card-glass", initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: sectionIdx * 0.1 }, children: [_jsxs("div", { className: "flex items-center gap-3 mb-6 pb-4 border-b border-dark-border", children: [_jsx(Icon, { size: 24, className: "text-accent" }), _jsx("h2", { className: "text-xl font-bold text-gray-900 dark:text-white", children: section.title })] }), _jsx("div", { className: "space-y-4", children: section.items.map((item, itemIdx) => (_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "font-medium text-gray-900 dark:text-white", children: item.label }), item.description && (_jsx("p", { className: "text-sm text-gray-600 dark:text-gray-400", children: item.description })), item.value && (_jsx("p", { className: "text-sm text-gray-600 dark:text-gray-400", children: item.value }))] }), item.toggle !== undefined && (_jsx("button", { onClick: item.onChange, className: `relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${item.toggle ? 'bg-accent' : 'bg-gray-300 dark:bg-dark-border'}`, children: _jsx("span", { className: `inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${item.toggle ? 'translate-x-6' : 'translate-x-1'}` }) }))] }, itemIdx))) })] }, section.title));
                }) })] }));
}
