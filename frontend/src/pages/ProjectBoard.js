import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { projectAPI } from '../services/api';
import { useProjectStore } from '../store/projectStore';
import { useAuthStore } from '../store/authStore';
import { joinProject, subscribeToProject } from '../services/websocket';
import KanbanBoard from '../components/KanbanBoard';
import ProjectMembers from '../components/ProjectMembers';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
function ProjectBoard() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const { selectedProject, setSelectedProject } = useProjectStore();
    const [loading, setLoading] = useState(true);
    const fetchProject = useCallback(async () => {
        if (!id)
            return;
        try {
            const response = await projectAPI.getProject(id);
            setSelectedProject(response.data.data);
        }
        catch {
            toast.error('Failed to load project');
            navigate('/');
        }
        finally {
            setLoading(false);
        }
    }, [id, navigate, setSelectedProject]);
    useEffect(() => {
        if (!id)
            return;
        fetchProject();
        joinProject(id);
        subscribeToProject({
            onTaskChange: () => {
                fetchProject();
                toast('Board updated', { icon: '🔄' });
            },
            onComment: () => {
                fetchProject();
                toast('New comment', { icon: '💬' });
            },
            onMemberAdded: () => {
                fetchProject();
                toast.success('Team member joined');
            },
        });
    }, [id, fetchProject]);
    if (loading) {
        return (_jsx("div", { className: "flex items-center justify-center h-screen", children: _jsx("div", { className: "animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent" }) }));
    }
    if (!selectedProject) {
        return (_jsx("div", { className: "flex items-center justify-center h-screen", children: _jsxs("div", { className: "text-center", children: [_jsx("h1", { className: "text-2xl font-bold text-gray-900 dark:text-white mb-4", children: "Project not found" }), _jsx("button", { onClick: () => navigate('/'), className: "btn-primary", children: "Back to Dashboard" })] }) }));
    }
    return (_jsxs(motion.div, { className: "min-h-screen bg-white dark:bg-dark-bg", initial: { opacity: 0 }, animate: { opacity: 1 }, children: [_jsx("div", { className: "border-b border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card", children: _jsx("div", { className: "px-8 py-6 flex items-center justify-between", children: _jsxs("div", { className: "flex items-center gap-4", children: [_jsx("button", { type: "button", onClick: () => navigate('/'), className: "p-2 hover:bg-gray-100 dark:hover:bg-dark-border rounded-lg transition-colors", title: "Back to dashboard", children: _jsx(ArrowLeft, { size: 20, className: "text-gray-600 dark:text-gray-400" }) }), _jsxs("div", { children: [_jsx("h1", { className: "text-3xl font-bold text-gray-900 dark:text-white", children: selectedProject.name }), _jsx("p", { className: "text-sm text-gray-600 dark:text-gray-400 mt-1", children: selectedProject.description })] })] }) }) }), _jsx("div", { className: "px-8 py-6 border-b border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card", children: _jsx(ProjectMembers, { projectId: selectedProject.id, ownerId: selectedProject.ownerId, currentUserId: user?.id || '', members: selectedProject.members || [], onMemberAdded: fetchProject }) }), _jsx(KanbanBoard, { project: selectedProject, onTasksChange: fetchProject })] }));
}
export default ProjectBoard;
