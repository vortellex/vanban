import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Mail, Plus, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
export default function TeamPage() {
    const [teamMembers] = useState([
        { id: '1', name: 'You', email: 'user@example.com', role: 'Owner', avatar: 'Y' },
        { id: '2', name: 'John Doe', email: 'john@example.com', role: 'Admin', avatar: 'JD' },
    ]);
    const [inviteEmail, setInviteEmail] = useState('');
    const [showInvite, setShowInvite] = useState(false);
    const handleInvite = (e) => {
        e.preventDefault();
        toast.success(`Invitation sent to ${inviteEmail}`);
        setInviteEmail('');
        setShowInvite(false);
    };
    return (_jsxs("div", { className: "p-8", children: [_jsxs("div", { className: "flex items-center justify-between mb-8", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-4xl font-bold text-gray-900 dark:text-white mb-2", children: "Team" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400", children: "Manage your team members and permissions" })] }), _jsxs("button", { onClick: () => setShowInvite(true), className: "btn-primary flex items-center gap-2", children: [_jsx(Plus, { size: 20 }), "Invite Member"] })] }), showInvite && (_jsx(motion.div, { className: "card-glass mb-8 max-w-md", initial: { opacity: 0, y: -20 }, animate: { opacity: 1, y: 0 }, children: _jsxs("form", { onSubmit: handleInvite, children: [_jsx("label", { className: "block text-sm font-medium mb-2", children: "Email Address" }), _jsxs("div", { className: "flex gap-2", children: [_jsx("input", { type: "email", value: inviteEmail, onChange: (e) => setInviteEmail(e.target.value), required: true, placeholder: "user@example.com", className: "flex-1 px-4 py-2 bg-dark-border/50 border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-gray-900 dark:text-white" }), _jsx("button", { type: "submit", className: "btn-primary", children: "Send" })] }), _jsx("button", { type: "button", onClick: () => setShowInvite(false), className: "mt-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300", children: "Cancel" })] }) })), _jsx("h2", { className: "text-xl font-bold mb-4 text-gray-900 dark:text-white", children: "Team Members" }), _jsx(motion.div, { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", initial: { opacity: 0 }, animate: { opacity: 1 }, children: teamMembers.map((member, idx) => (_jsxs(motion.div, { className: "card-glass p-6 text-center", initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: idx * 0.1 }, children: [_jsx("div", { className: "w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-accent to-accent-light rounded-full flex items-center justify-center", children: _jsx("span", { className: "text-white font-bold text-xl", children: member.avatar }) }), _jsx("h3", { className: "font-bold text-gray-900 dark:text-white mb-1", children: member.name }), _jsxs("div", { className: "flex items-center justify-center gap-1 text-sm text-gray-500 dark:text-gray-400 mb-4", children: [_jsx(Mail, { size: 14 }), member.email] }), _jsxs("div", { className: "flex items-center justify-center gap-2 mb-4", children: [_jsx(Shield, { size: 16, className: "text-accent" }), _jsx("span", { className: "px-2 py-1 bg-accent/20 text-accent text-xs font-semibold rounded", children: member.role })] })] }, member.id))) })] }));
}
