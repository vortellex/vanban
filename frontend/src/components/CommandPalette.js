import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Folder, Users, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useProjectStore } from '../store/projectStore';
import { useAuthStore } from '../store/authStore';
import { useUIStore } from '../store/uiStore';
const labelMap = {
    Projects: { icon: Folder },
    Tasks: { icon: CheckCircle2 },
    Members: { icon: Users },
};
export const CommandPalette = () => {
    const { isPaletteOpen, closePalette } = useUIStore();
    const { projects, selectedProject } = useProjectStore();
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef(null);
    const projectItems = useMemo(() => {
        return projects.map((project) => ({
            id: `project-${project.id}`,
            section: 'Projects',
            title: project.name,
            description: project.description || 'Project',
            action: () => navigate(`/project/${project.id}`),
        }));
    }, [projects, navigate]);
    const taskItems = useMemo(() => {
        const allTasks = projects.flatMap((project) => (project.tasks || []).map((task) => ({
            ...task,
            projectName: project.name,
            projectId: project.id,
        })));
        return allTasks.map((task) => ({
            id: `task-${task.id}`,
            section: 'Tasks',
            title: task.title,
            description: `${task.projectName} • ${task.status.replace('-', ' ')}`,
            action: () => navigate(`/project/${task.projectId}`),
        }));
    }, [projects, navigate]);
    const memberItems = useMemo(() => {
        const members = selectedProject?.members?.map((member) => member.user).filter(Boolean) || [];
        if (user)
            members.unshift(user);
        const uniqueMembers = Array.from(new Map(members.map((m) => [m.id, m])).values());
        return uniqueMembers.map((member) => ({
            id: `member-${member.id}`,
            section: 'Members',
            title: member.username,
            description: member.email || 'Team member',
            action: () => navigate('/team'),
        }));
    }, [selectedProject?.members, user, navigate]);
    const allItems = useMemo(() => [...projectItems, ...taskItems, ...memberItems], [projectItems, taskItems, memberItems]);
    const filteredItems = useMemo(() => {
        if (!query.trim())
            return allItems.slice(0, 8);
        const lower = query.toLowerCase();
        return allItems.filter((item) => item.title.toLowerCase().includes(lower) || item.description.toLowerCase().includes(lower)).slice(0, 10);
    }, [allItems, query]);
    useEffect(() => {
        if (isPaletteOpen) {
            setQuery('');
            setSelectedIndex(0);
            setTimeout(() => inputRef.current?.focus(), 10);
        }
    }, [isPaletteOpen]);
    useEffect(() => {
        if (!isPaletteOpen)
            return;
        const handleKeyDown = (event) => {
            if (event.key === 'ArrowDown') {
                event.preventDefault();
                setSelectedIndex((prev) => Math.min(prev + 1, filteredItems.length - 1));
            }
            else if (event.key === 'ArrowUp') {
                event.preventDefault();
                setSelectedIndex((prev) => Math.max(prev - 1, 0));
            }
            else if (event.key === 'Enter') {
                event.preventDefault();
                filteredItems[selectedIndex]?.action();
                closePalette();
            }
            else if (event.key === 'Escape') {
                closePalette();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [filteredItems, selectedIndex, closePalette, isPaletteOpen]);
    if (!isPaletteOpen)
        return null;
    return (_jsx(motion.div, { className: "fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4", initial: { opacity: 0 }, animate: { opacity: 1 }, children: _jsxs(motion.div, { className: "w-full max-w-2xl bg-white dark:bg-dark-card rounded-3xl border border-dark-border shadow-2xl overflow-hidden", initial: { scale: 0.95, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { duration: 0.2 }, children: [_jsxs("div", { className: "p-5 border-b border-dark-border flex items-center gap-3", children: [_jsx(Search, { className: "text-gray-500" }), _jsx("input", { ref: inputRef, value: query, onChange: (e) => setQuery(e.target.value), placeholder: "Search tasks, projects, members...", className: "w-full bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400" }), _jsx("button", { onClick: closePalette, className: "text-gray-400 hover:text-white", children: "Esc" })] }), _jsx("div", { className: "max-h-96 overflow-y-auto", children: filteredItems.length === 0 ? (_jsx("div", { className: "p-6 text-center text-gray-500", children: "No results found." })) : (filteredItems.map((item, index) => {
                        const Icon = labelMap[item.section].icon;
                        return (_jsx("button", { onClick: () => {
                                item.action();
                                closePalette();
                            }, className: `w-full text-left px-5 py-4 border-b border-dark-border hover:bg-gray-100 dark:hover:bg-dark-border transition-all ${index === selectedIndex ? 'bg-gray-100 dark:bg-dark-border' : ''}`, children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "bg-gray-200 dark:bg-dark-bg p-2 rounded-xl", children: _jsx(Icon, { size: 18, className: "text-accent" }) }), _jsxs("div", { className: "flex-1", children: [_jsx("p", { className: "font-semibold text-gray-900 dark:text-white", children: item.title }), _jsx("p", { className: "text-sm text-gray-500 dark:text-gray-400", children: item.description })] }), _jsx(ArrowRight, { size: 18, className: "text-gray-400" })] }) }, item.id));
                    })) })] }) }));
};
