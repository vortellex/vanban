import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProjectStore } from '../store/projectStore';
import { projectAPI } from '../services/api';
import toast from 'react-hot-toast';
import { Plus, LayoutGrid, List } from 'lucide-react';
import { motion } from 'framer-motion';
export default function ProjectsPage() {
    const navigate = useNavigate();
    const { projects, setProjects } = useProjectStore();
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid');
    const [showNewProject, setShowNewProject] = useState(false);
    const [projectName, setProjectName] = useState('');
    const [projectDesc, setProjectDesc] = useState('');
    const [filter, setFilter] = useState('all');
    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await projectAPI.getProjects();
                setProjects(response.data.data || []);
            }
            catch (error) {
                toast.error('Failed to fetch projects');
            }
            finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);
    const handleCreateProject = async (e) => {
        e.preventDefault();
        try {
            const response = await projectAPI.createProject(projectName, projectDesc);
            setProjects([...projects, response.data.data]);
            setProjectName('');
            setProjectDesc('');
            setShowNewProject(false);
            toast.success('Project created!');
        }
        catch (error) {
            toast.error('Failed to create project');
        }
    };
    const getGradientColor = (projectName) => {
        const hash = projectName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const gradients = [
            'from-blue-500 to-blue-600',
            'from-purple-500 to-purple-600',
            'from-pink-500 to-pink-600',
            'from-green-500 to-green-600',
            'from-yellow-500 to-yellow-600',
            'from-indigo-500 to-indigo-600',
        ];
        return gradients[hash % gradients.length];
    };
    const completedTasks = (project) => {
        return project.tasks?.filter(t => t.status === 'Done').length || 0;
    };
    const progressPercent = (project) => {
        const total = project.tasks?.length || 0;
        if (total === 0)
            return 0;
        return Math.round((completedTasks(project) / total) * 100);
    };
    return (_jsxs("div", { className: "p-8", children: [_jsxs("div", { className: "flex items-center justify-between mb-8", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-4xl font-bold text-gray-900 dark:text-white mb-2", children: "Projects" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400", children: "Manage your collaborative projects" })] }), _jsxs("button", { onClick: () => setShowNewProject(true), className: "btn-primary flex items-center gap-2", children: [_jsx(Plus, { size: 20 }), "New Project"] })] }), _jsxs("div", { className: "flex items-center justify-between mb-6 gap-4", children: [_jsx("div", { className: "flex gap-2", children: ['all', 'mine', 'shared'].map((f) => (_jsx("button", { onClick: () => setFilter(f), className: `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${filter === f
                                ? 'bg-accent text-white'
                                : 'bg-gray-200 dark:bg-dark-card text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-dark-border'}`, children: f === 'all' ? 'All Projects' : f === 'mine' ? 'My Projects' : 'Shared with Me' }, f))) }), _jsxs("div", { className: "flex gap-2", children: [_jsx("button", { onClick: () => setViewMode('grid'), className: `p-2 rounded-lg ${viewMode === 'grid' ? 'bg-accent text-white' : 'bg-gray-200 dark:bg-dark-card'}`, children: _jsx(LayoutGrid, { size: 20 }) }), _jsx("button", { onClick: () => setViewMode('list'), className: `p-2 rounded-lg ${viewMode === 'list' ? 'bg-accent text-white' : 'bg-gray-200 dark:bg-dark-card'}`, children: _jsx(List, { size: 20 }) })] })] }), showNewProject && (_jsx(motion.div, { className: "card-glass mb-8 max-w-lg", initial: { opacity: 0, y: -20 }, animate: { opacity: 1, y: 0 }, children: _jsxs("form", { onSubmit: handleCreateProject, children: [_jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block text-sm font-medium mb-2", children: "Project Name" }), _jsx("input", { type: "text", value: projectName, onChange: (e) => setProjectName(e.target.value), required: true, className: "w-full px-4 py-2 bg-dark-border/50 border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400" })] }), _jsxs("div", { className: "mb-6", children: [_jsx("label", { className: "block text-sm font-medium mb-2", children: "Description" }), _jsx("textarea", { value: projectDesc, onChange: (e) => setProjectDesc(e.target.value), className: "w-full px-4 py-2 bg-dark-border/50 border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400" })] }), _jsxs("div", { className: "flex gap-2", children: [_jsx("button", { type: "submit", className: "btn-primary", children: "Create Project" }), _jsx("button", { type: "button", onClick: () => setShowNewProject(false), className: "btn-secondary", children: "Cancel" })] })] }) })), loading ? (_jsx("div", { className: "flex items-center justify-center h-96", children: _jsx("div", { className: "animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent" }) })) : projects.length === 0 ? (_jsxs("div", { className: "text-center py-16", children: [_jsx("div", { className: "inline-block p-4 bg-gray-200 dark:bg-dark-card rounded-full mb-4", children: _jsx(Plus, { size: 32, className: "text-gray-500 dark:text-gray-400" }) }), _jsx("h3", { className: "text-xl font-semibold mb-2", children: "No projects yet" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 mb-4", children: "Create your first project to get started" }), _jsx("button", { onClick: () => setShowNewProject(true), className: "btn-primary", children: "Create Project" })] })) : viewMode === 'grid' ? (_jsx(motion.div, { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { staggerChildren: 0.1 }, children: projects.map((project, idx) => (_jsxs(motion.div, { className: "card-glass overflow-hidden group cursor-pointer", onClick: () => navigate(`/project/${project.id}`), initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: idx * 0.05 }, children: [_jsx("div", { className: `h-32 bg-gradient-to-br ${getGradientColor(project.name)} relative overflow-hidden`, children: _jsx("div", { className: "absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity", children: _jsx("div", { className: "absolute top-0 right-0 w-40 h-40 bg-white rounded-full -mr-20 -mt-20" }) }) }), _jsxs("div", { className: "p-4 -mt-8 relative z-10", children: [_jsx("h3", { className: "text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-accent transition-colors", children: project.name }), _jsx("p", { className: "text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2", children: project.description }), _jsx("div", { className: "flex items-center justify-between", children: _jsxs("div", { className: "flex gap-3", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs text-gray-500 dark:text-gray-400", children: "Tasks" }), _jsx("p", { className: "text-lg font-bold text-gray-900 dark:text-white", children: project.tasks?.length || 0 })] }), _jsxs("div", { children: [_jsx("p", { className: "text-xs text-gray-500 dark:text-gray-400", children: "Done" }), _jsx("p", { className: "text-lg font-bold text-green-500", children: completedTasks(project) })] })] }) }), _jsxs("div", { className: "mt-4", children: [_jsxs("div", { className: "flex items-center justify-between mb-2", children: [_jsx("p", { className: "text-xs font-medium text-gray-600 dark:text-gray-400", children: "Progress" }), _jsxs("p", { className: "text-xs font-bold text-gray-900 dark:text-white", children: [progressPercent(project), "%"] })] }), _jsx("div", { className: "w-full h-2 bg-gray-300 dark:bg-dark-border rounded-full overflow-hidden", children: _jsx(motion.div, { className: "h-full bg-gradient-to-r from-accent to-accent-light rounded-full", initial: { width: 0 }, animate: { width: `${progressPercent(project)}%` }, transition: { duration: 0.5, ease: 'easeOut' } }) })] })] })] }, project.id))) })) : (_jsx(motion.div, { className: "space-y-3", initial: { opacity: 0 }, animate: { opacity: 1 }, children: projects.map((project) => (_jsxs(motion.div, { className: "card-glass p-4 flex items-center justify-between cursor-pointer group", onClick: () => navigate(`/project/${project.id}`), whileHover: { x: 8 }, children: [_jsxs("div", { className: "flex-1", children: [_jsx("h3", { className: "font-bold text-gray-900 dark:text-white group-hover:text-accent transition-colors", children: project.name }), _jsx("p", { className: "text-sm text-gray-600 dark:text-gray-400", children: project.description })] }), _jsxs("div", { className: "flex items-center gap-8", children: [_jsxs("div", { className: "text-right", children: [_jsx("p", { className: "text-sm text-gray-500 dark:text-gray-400", children: "Progress" }), _jsxs("p", { className: "font-bold text-accent", children: [progressPercent(project), "%"] })] }), _jsxs("div", { className: "text-right", children: [_jsx("p", { className: "text-sm text-gray-500 dark:text-gray-400", children: "Tasks" }), _jsx("p", { className: "font-bold text-gray-900 dark:text-white", children: project.tasks?.length || 0 })] })] })] }, project.id))) }))] }));
}
