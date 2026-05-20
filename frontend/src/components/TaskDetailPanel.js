import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { commentAPI, taskAPI } from '../services/api';
import toast from 'react-hot-toast';
import { X, Edit2, Calendar, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
function TaskDetailPanel({ task, members, ownerId, onClose, onTaskUpdated }) {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loadingComments, setLoadingComments] = useState(true);
    const [assigneeId, setAssigneeId] = useState(task.assigneeId || '');
    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const [editedTitle, setEditedTitle] = useState(task.title);
    const [editedDescription, setEditedDescription] = useState(task.description || '');
    const [isEditingDescription, setIsEditingDescription] = useState(false);
    const [priority, setPriority] = useState(task.priority || 'Medium');
    const [showReactions, setShowReactions] = useState(null);
    const team = members.map((m) => m.user).filter(Boolean);
    if (!team.some((u) => u.id === ownerId)) {
        team.unshift({ id: ownerId, username: 'Project owner', email: '' });
    }
    useEffect(() => {
        setAssigneeId(task.assigneeId || '');
        setEditedTitle(task.title);
        setEditedDescription(task.description || '');
        setPriority(task.priority || 'Medium');
    }, [task]);
    useEffect(() => {
        const load = async () => {
            try {
                const res = await commentAPI.getTaskComments(task.id);
                setComments(res.data.data || []);
            }
            catch {
                toast.error('Failed to load comments');
            }
            finally {
                setLoadingComments(false);
            }
        };
        load();
    }, [task.id]);
    const handleUpdateTitle = async () => {
        if (!editedTitle.trim()) {
            setEditedTitle(task.title);
            setIsEditingTitle(false);
            return;
        }
        try {
            const res = await taskAPI.updateTask(task.id, { title: editedTitle });
            onTaskUpdated(res.data.data);
            setIsEditingTitle(false);
            toast.success('Title updated');
        }
        catch {
            toast.error('Failed to update title');
            setEditedTitle(task.title);
            setIsEditingTitle(false);
        }
    };
    const handleUpdateDescription = async () => {
        try {
            const res = await taskAPI.updateTask(task.id, { description: editedDescription });
            onTaskUpdated(res.data.data);
            setIsEditingDescription(false);
            toast.success('Description updated');
        }
        catch {
            toast.error('Failed to update description');
            setEditedDescription(task.description || '');
            setIsEditingDescription(false);
        }
    };
    const handleAssign = async (userId) => {
        try {
            const res = await taskAPI.assignTask(task.id, userId || null);
            onTaskUpdated(res.data.data);
            setAssigneeId(userId);
            toast.success(userId ? 'Task assigned' : 'Assignment cleared');
        }
        catch {
            toast.error('Failed to assign task');
        }
    };
    const handlePriorityChange = async (newPriority) => {
        try {
            const res = await taskAPI.updateTask(task.id, { priority: newPriority });
            onTaskUpdated(res.data.data);
            setPriority(newPriority);
            toast.success('Priority updated');
        }
        catch {
            toast.error('Failed to update priority');
        }
    };
    const handleStatusChange = async (newStatus) => {
        try {
            const res = await taskAPI.updateTask(task.id, { status: newStatus });
            onTaskUpdated(res.data.data);
            toast.success('Status updated');
        }
        catch {
            toast.error('Failed to update status');
        }
    };
    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim())
            return;
        try {
            const res = await commentAPI.createComment(task.id, newComment.trim());
            setComments([...comments, res.data.data]);
            setNewComment('');
            toast.success('Comment added');
        }
        catch {
            toast.error('Failed to add comment');
        }
    };
    const priorityEmojis = { High: '🔴', Medium: '🟡', Low: '🟢' };
    const statusColors = {
        'todo': 'from-blue-500 to-blue-600',
        'in-progress': 'from-orange-500 to-orange-600',
        'in-review': 'from-purple-500 to-purple-600',
        'done': 'from-green-500 to-green-600',
    };
    const reactionEmojis = ['👍', '❤️', '😂', '😮', '😢'];
    return (_jsx(motion.div, { className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4", onClick: onClose, initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, children: _jsxs(motion.div, { className: "bg-dark-card border border-dark-border rounded-xl w-full max-h-[90vh] overflow-hidden flex shadow-2xl", onClick: (e) => e.stopPropagation(), initial: { scale: 0.95, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { duration: 0.2 }, children: [_jsxs("div", { className: "flex-1 p-6 overflow-y-auto border-r border-dark-border", children: [_jsxs("div", { className: "flex items-center justify-between mb-6", children: [_jsx("div", { className: "flex-1", children: isEditingTitle ? (_jsx("input", { autoFocus: true, value: editedTitle, onChange: (e) => setEditedTitle(e.target.value), onBlur: handleUpdateTitle, onKeyPress: (e) => e.key === 'Enter' && handleUpdateTitle(), className: "text-2xl font-bold bg-dark-border/50 border border-accent rounded px-3 py-2 text-white w-full" })) : (_jsxs("div", { className: "flex items-center gap-2 group", children: [_jsx("h2", { className: "text-2xl font-bold text-white", children: task.title }), _jsx("button", { onClick: () => setIsEditingTitle(true), className: "opacity-0 group-hover:opacity-100 transition-opacity", children: _jsx(Edit2, { size: 18, className: "text-gray-400 hover:text-accent" }) })] })) }), _jsx("button", { onClick: onClose, className: "p-2 hover:bg-dark-border rounded-lg transition-colors", children: _jsx(X, { size: 20, className: "text-gray-400" }) })] }), _jsxs("div", { className: "mb-6", children: [_jsx("label", { className: "text-sm text-gray-400 block mb-2", children: "Status" }), _jsx("div", { className: "flex gap-2", children: ['todo', 'in-progress', 'in-review', 'done'].map((status) => (_jsx("button", { onClick: () => handleStatusChange(status), className: `px-3 py-2 rounded-lg font-medium text-sm transition-all ${task.status === status
                                            ? `bg-gradient-to-r ${statusColors[status]} text-white`
                                            : 'bg-dark-border text-gray-400 hover:text-white'}`, children: status.replace('-', ' ') }, status))) })] }), _jsxs("div", { className: "mb-6", children: [_jsx("label", { className: "text-sm text-gray-400 block mb-2", children: "Priority" }), _jsx("div", { className: "flex gap-2", children: ['High', 'Medium', 'Low'].map((p) => (_jsxs("button", { onClick: () => handlePriorityChange(p), className: `flex items-center gap-1 px-3 py-2 rounded-lg font-medium text-sm transition-all ${priority === p
                                            ? 'bg-accent text-white'
                                            : 'bg-dark-border text-gray-400 hover:text-white'}`, children: [_jsx("span", { children: priorityEmojis[p] }), p] }, p))) })] }), _jsxs("div", { className: "mb-6", children: [_jsx("label", { className: "text-sm text-gray-400 block mb-2", children: "Assign to" }), _jsxs("select", { value: assigneeId, onChange: (e) => handleAssign(e.target.value), className: "w-full px-4 py-2 bg-dark-border border border-dark-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-accent", children: [_jsx("option", { value: "", children: "Unassigned" }), team.map((u) => (_jsx("option", { value: u.id, children: u.username }, u.id)))] })] }), _jsxs("div", { className: "mb-6", children: [_jsxs("div", { className: "flex items-center justify-between mb-2", children: [_jsx("label", { className: "text-sm text-gray-400", children: "Description" }), _jsx("button", { onClick: () => setIsEditingDescription(!isEditingDescription), className: "text-gray-400 hover:text-accent transition-colors", children: _jsx(Edit2, { size: 16 }) })] }), isEditingDescription ? (_jsxs("div", { children: [_jsx("textarea", { value: editedDescription, onChange: (e) => setEditedDescription(e.target.value), className: "w-full px-4 py-2 bg-dark-border/50 border border-dark-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-accent resize-none", rows: 4 }), _jsxs("div", { className: "flex gap-2 mt-2", children: [_jsx("button", { onClick: handleUpdateDescription, className: "btn-primary text-sm", children: "Save" }), _jsx("button", { onClick: () => {
                                                        setEditedDescription(task.description || '');
                                                        setIsEditingDescription(false);
                                                    }, className: "btn-secondary text-sm", children: "Cancel" })] })] })) : (_jsx("p", { className: "text-gray-400 p-3 bg-dark-border/30 rounded-lg", children: editedDescription || 'No description added' }))] }), task.dueDate && (_jsxs("div", { className: "mb-6 p-3 bg-dark-border/30 rounded-lg flex items-center gap-2", children: [_jsx(Calendar, { size: 16, className: "text-gray-400" }), _jsxs("div", { children: [_jsx("p", { className: "text-sm text-gray-400", children: "Due Date" }), _jsx("p", { className: "text-white font-medium", children: new Date(task.dueDate).toLocaleDateString() })] })] }))] }), _jsxs("div", { className: "w-96 bg-dark-border/20 flex flex-col border-l border-dark-border", children: [_jsxs("div", { className: "p-4 border-b border-dark-border flex items-center gap-2", children: [_jsx(MessageCircle, { size: 18, className: "text-accent" }), _jsxs("h3", { className: "font-semibold text-white", children: ["Comments (", comments.length, ")"] })] }), _jsx("div", { className: "flex-1 overflow-y-auto p-4 space-y-4", children: loadingComments ? (_jsx("p", { className: "text-sm text-gray-500", children: "Loading comments..." })) : comments.length === 0 ? (_jsx("p", { className: "text-sm text-gray-500 text-center py-8", children: "No comments yet" })) : (comments.map((comment) => (_jsxs(motion.div, { className: "bg-dark-card border border-dark-border rounded-lg p-3", initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, children: [_jsxs("div", { className: "flex items-center justify-between mb-2", children: [_jsx("p", { className: "text-sm font-medium text-white", children: comment.author?.username || 'User' }), _jsx("p", { className: "text-xs text-gray-500", children: "Just now" })] }), _jsx("p", { className: "text-sm text-gray-300 mb-2", children: comment.content }), _jsxs("div", { className: "relative", children: [_jsx("button", { onClick: () => setShowReactions(showReactions === comment.id ? null : comment.id), className: "text-xs text-gray-500 hover:text-accent transition-colors", children: "React" }), showReactions === comment.id && (_jsx(motion.div, { className: "absolute bottom-full left-0 mb-2 flex gap-1 bg-dark-card border border-dark-border rounded-lg p-2", initial: { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 }, children: reactionEmojis.map((emoji) => (_jsx("button", { onClick: () => {
                                                        toast.success(`Reacted with ${emoji}`);
                                                        setShowReactions(null);
                                                    }, className: "text-lg hover:scale-125 transition-transform", children: emoji }, emoji))) }))] })] }, comment.id)))) }), _jsx("div", { className: "border-t border-dark-border p-4", children: _jsxs("form", { onSubmit: handleAddComment, className: "flex gap-2", children: [_jsx("input", { type: "text", value: newComment, onChange: (e) => setNewComment(e.target.value), placeholder: "Add a comment...", className: "flex-1 px-3 py-2 bg-dark-border/50 border border-dark-border rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent" }), _jsx("button", { type: "submit", className: "btn-primary text-sm", children: "Send" })] }) })] })] }) }));
}
export default TaskDetailPanel;
