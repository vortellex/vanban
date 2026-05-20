import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { useUIStore } from '../store/uiStore';
import { X } from 'lucide-react';
export const CheatsheetModal = () => {
    const { isCheatsheetOpen, closeCheatsheet } = useUIStore();
    if (!isCheatsheetOpen)
        return null;
    const shortcuts = [
        { key: 'Cmd+K', description: 'Open search palette' },
        { key: 'N', description: 'New task (project board)' },
        { key: 'P', description: 'Go to Projects' },
        { key: 'Esc', description: 'Close modals or palettes' },
        { key: '?', description: 'Open this cheatsheet' },
    ];
    return (_jsx(motion.div, { className: "fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4", initial: { opacity: 0 }, animate: { opacity: 1 }, children: _jsxs(motion.div, { className: "w-full max-w-xl bg-white dark:bg-dark-card rounded-3xl shadow-2xl border border-dark-border overflow-hidden", initial: { scale: 0.95, opacity: 0 }, animate: { scale: 1, opacity: 1 }, children: [_jsxs("div", { className: "flex items-center justify-between px-6 py-5 border-b border-dark-border", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-xl font-bold text-gray-900 dark:text-white", children: "Keyboard shortcuts" }), _jsx("p", { className: "text-sm text-gray-500 dark:text-gray-400", children: "Navigate faster with quick keys." })] }), _jsx("button", { onClick: closeCheatsheet, className: "p-2 rounded-lg hover:bg-dark-border transition-colors", children: _jsx(X, { size: 20, className: "text-gray-400" }) })] }), _jsx("div", { className: "p-6 space-y-4", children: shortcuts.map((shortcut) => (_jsxs("div", { className: "flex items-center justify-between bg-gray-100 dark:bg-dark-border rounded-2xl p-4", children: [_jsx("div", { children: _jsx("p", { className: "text-sm font-semibold text-gray-900 dark:text-white", children: shortcut.description }) }), _jsx("div", { className: "inline-flex items-center gap-1 rounded-lg border border-gray-300 dark:border-dark-border bg-white dark:bg-dark-card px-3 py-2 text-sm text-gray-700 dark:text-gray-200", children: shortcut.key.split('+').map((part, idx) => (_jsx("span", { className: "font-semibold", children: part }, idx))) })] }, shortcut.key))) })] }) }));
};
