import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Calendar, MoreVertical } from 'lucide-react';
function TaskCard({ task, onClick, onStatusChange }) {
    const [showStatusMenu, setShowStatusMenu] = useState(false);
    const STATUSES = ['todo', 'in-progress', 'in-review', 'done'];
    const getPriorityColor = (priority) => {
        switch (priority?.toLowerCase()) {
            case 'high':
                return { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-l-4 border-l-red-500' };
            case 'medium':
                return { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-l-4 border-l-yellow-500' };
            case 'low':
                return { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-l-4 border-l-green-500' };
            default:
                return { bg: 'bg-gray-500/20', text: 'text-gray-400', border: 'border-l-4 border-l-gray-500' };
        }
    };
    const priorityColor = getPriorityColor(task.priority);
    const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'done';
    const isDueSoon = task.dueDate &&
        new Date(task.dueDate) > new Date() &&
        new Date(task.dueDate) < new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);
    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };
    return (_jsxs(motion.div, { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, whileHover: { y: -4 }, className: `group card-glass cursor-pointer p-4 ${priorityColor.border} transition-all duration-200`, onClick: onClick, children: [_jsxs("div", { className: "flex items-start justify-between mb-3", children: [_jsx("div", { className: "flex-1 pr-2", children: _jsx("h4", { className: "font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-accent transition-colors", children: task.title }) }), _jsxs("div", { className: "relative", children: [_jsx("button", { type: "button", onClick: (e) => {
                                    e.stopPropagation();
                                    setShowStatusMenu(!showStatusMenu);
                                }, className: "p-1 hover:bg-dark-border rounded transition-colors opacity-0 group-hover:opacity-100", children: _jsx(MoreVertical, { size: 16, className: "text-gray-400" }) }), showStatusMenu && (_jsx(motion.div, { className: "absolute right-0 mt-1 bg-dark-card border border-dark-border rounded-lg shadow-lg z-10 overflow-hidden", initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, children: STATUSES.map((status) => (_jsx("button", { type: "button", onClick: (e) => {
                                        e.stopPropagation();
                                        onStatusChange(status);
                                        setShowStatusMenu(false);
                                    }, className: "block w-full text-left px-3 py-2 hover:bg-dark-border text-sm text-gray-300 hover:text-white transition-colors", children: status.replace('-', ' ') }, status))) }))] })] }), task.description && (_jsx("p", { className: "text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3", children: task.description })), task.dueDate && (_jsxs("div", { className: `flex items-center gap-1 text-xs mb-3 px-2 py-1 rounded ${isOverdue ? 'bg-red-500/20 text-red-400' : isDueSoon ? 'bg-yellow-500/20 text-yellow-400' : 'bg-gray-500/20 text-gray-400'}`, children: [_jsx(Calendar, { size: 12 }), formatDate(task.dueDate), isOverdue && _jsx(AlertCircle, { size: 12 })] })), _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: `px-2 py-1 text-xs font-semibold rounded ${priorityColor.bg} ${priorityColor.text}`, children: task.priority || 'Normal' }), task.assignee && (_jsx("div", { className: "w-6 h-6 rounded-full bg-gradient-to-br from-accent to-accent-light flex items-center justify-center text-white text-xs font-bold", children: task.assignee.username?.charAt(0).toUpperCase() }))] })] }));
}
export default TaskCard;
