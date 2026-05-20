import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { projectAPI, userAPI } from '../services/api';
import toast from 'react-hot-toast';
function ProjectMembers({ projectId, ownerId, currentUserId, members, onMemberAdded }) {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const isOwner = ownerId === currentUserId;
    const handleInvite = async (e) => {
        e.preventDefault();
        if (!email.trim())
            return;
        setLoading(true);
        try {
            const userRes = await userAPI.searchByEmail(email.trim());
            const user = userRes.data.data;
            await projectAPI.addMember(projectId, user.id, 'member');
            setEmail('');
            toast.success(`${user.username} added to project`);
            onMemberAdded();
        }
        catch (error) {
            toast.error(error.response?.data?.message || 'Could not add member');
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs("div", { className: "card mb-6", children: [_jsx("h3", { className: "font-bold mb-3", children: "Team members" }), _jsxs("ul", { className: "space-y-2 mb-4", children: [members.map((m) => (_jsxs("li", { className: "flex justify-between text-sm", children: [_jsxs("span", { children: [m.user?.username || 'Member', " (", m.user?.email, ")"] }), _jsx("span", { className: "text-gray-500 capitalize", children: m.role })] }, m.id))), members.length === 0 && _jsx("li", { className: "text-sm text-gray-500", children: "No members yet" })] }), isOwner && (_jsxs("form", { onSubmit: handleInvite, className: "flex gap-2", children: [_jsx("input", { type: "email", value: email, onChange: (e) => setEmail(e.target.value), placeholder: "Teammate email to invite", className: "flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm", required: true }), _jsx("button", { type: "submit", disabled: loading, className: "btn-primary text-sm whitespace-nowrap", children: loading ? 'Adding...' : 'Add member' })] }))] }));
}
export default ProjectMembers;
