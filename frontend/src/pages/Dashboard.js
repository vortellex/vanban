import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useProjectStore } from '../store/projectStore';
import { projectAPI, taskAPI } from '../services/api';
import toast from 'react-hot-toast';
import { TrendingUp, CheckCircle, AlertCircle, Users, FolderOpen, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
function Dashboard() {
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const { setProjects } = useProjectStore();
    const [loading, setLoading] = useState(true);
    const [myTasks, setMyTasks] = useState([]);
    const [stats, setStats] = useState({
        totalProjects: 0,
        completedThisWeek: 0,
        overdueTasks: 0,
        teamMembers: 0,
    });
    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch projects
                const projectResponse = await projectAPI.getProjects();
                const projectsData = projectResponse.data.data || [];
                setProjects(projectsData);
                // Fetch all tasks to find my tasks and stats
                let allMyTasks = [];
                let totalCompleted = 0;
                let totalOverdue = 0;
                let totalMembers = new Set();
                for (const project of projectsData) {
                    try {
                        const tasksResponse = await taskAPI.getProjectTasks(project.id);
                        const projectTasks = tasksResponse.data.data || [];
                        projectTasks.forEach((task) => {
                            if (task.assigneeId === user?.id) {
                                allMyTasks.push({ ...task, project: { id: project.id, name: project.name } });
                            }
                            if (task.status === 'Done') {
                                const doneDate = new Date(task.updatedAt);
                                const weekAgo = new Date();
                                weekAgo.setDate(weekAgo.getDate() - 7);
                                if (doneDate > weekAgo)
                                    totalCompleted++;
                            }
                            if (task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Done') {
                                totalOverdue++;
                            }
                            if (task.assigneeId)
                                totalMembers.add(task.assigneeId);
                        });
                    }
                    catch (error) {
                        // Skip if task fetch fails for a project
                    }
                }
                setMyTasks(allMyTasks.slice(0, 5)); // Show top 5
                setStats({
                    totalProjects: projectsData.length,
                    completedThisWeek: totalCompleted,
                    overdueTasks: totalOverdue,
                    teamMembers: totalMembers.size,
                });
            }
            catch (error) {
                toast.error('Failed to load dashboard data');
            }
            finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);
    const statCards = [
        {
            icon: _jsx(FolderOpen, { className: "w-8 h-8" }),
            label: 'Total Projects',
            value: stats.totalProjects,
            color: 'from-blue-500 to-blue-600',
        },
        {
            icon: _jsx(CheckCircle, { className: "w-8 h-8" }),
            label: 'Completed This Week',
            value: stats.completedThisWeek,
            trend: 12,
            color: 'from-green-500 to-green-600',
        },
        {
            icon: _jsx(AlertCircle, { className: "w-8 h-8" }),
            label: 'Overdue Tasks',
            value: stats.overdueTasks,
            color: 'from-red-500 to-red-600',
        },
        {
            icon: _jsx(Users, { className: "w-8 h-8" }),
            label: 'Team Members',
            value: stats.teamMembers,
            color: 'from-purple-500 to-purple-600',
        },
    ];
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };
    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.3 },
        },
    };
    return (_jsxs("div", { className: "p-8", children: [_jsxs("div", { className: "mb-8", children: [_jsxs("h1", { className: "text-4xl font-bold text-gray-900 dark:text-white mb-2", children: ["Welcome back, ", user?.username, "!"] }), _jsx("p", { className: "text-gray-600 dark:text-gray-400", children: "Here's what's happening with your projects today." })] }), loading ? (_jsx("div", { className: "flex items-center justify-center h-96", children: _jsx("div", { className: "animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent" }) })) : (_jsxs(_Fragment, { children: [_jsx(motion.div, { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8", variants: containerVariants, initial: "hidden", animate: "visible", children: statCards.map((stat, idx) => (_jsx(motion.div, { variants: itemVariants, children: _jsxs("div", { className: `card-glass relative overflow-hidden group`, children: [_jsx("div", { className: `absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300` }), _jsxs("div", { className: "relative", children: [_jsxs("div", { className: "flex items-center justify-between mb-4", children: [_jsx("div", { className: "p-3 bg-gradient-to-br from-accent/20 to-accent/10 rounded-lg", children: _jsx("div", { className: "text-accent", children: stat.icon }) }), stat.trend && (_jsxs("div", { className: "flex items-center gap-1 text-green-500 text-sm font-semibold", children: [_jsx(TrendingUp, { size: 16 }), stat.trend, "%"] }))] }), _jsx("p", { className: "text-gray-500 dark:text-gray-400 text-sm font-medium mb-1", children: stat.label }), _jsx("p", { className: "text-3xl font-bold text-gray-900 dark:text-white", children: stat.value })] })] }) }, idx))) }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [_jsx(motion.div, { className: "lg:col-span-2", variants: itemVariants, initial: "hidden", animate: "visible", children: _jsxs("div", { className: "card-glass", children: [_jsxs("div", { className: "flex items-center justify-between mb-6", children: [_jsx("h2", { className: "text-xl font-bold text-gray-900 dark:text-white", children: "My Tasks" }), _jsxs("button", { onClick: () => navigate('/my-tasks'), className: "flex items-center gap-1 text-accent hover:text-accent-light text-sm font-medium", children: ["View All ", _jsx(ArrowRight, { size: 16 })] })] }), _jsx("div", { className: "space-y-3", children: myTasks.length === 0 ? (_jsxs("div", { className: "text-center py-8", children: [_jsx(CheckCircle, { size: 32, className: "mx-auto text-green-500 mb-3" }), _jsx("p", { className: "text-gray-500 dark:text-gray-400", children: "No tasks assigned to you yet!" })] })) : (myTasks.map((task, idx) => (_jsx(motion.div, { className: "group p-4 bg-dark-border/30 hover:bg-dark-border/60 rounded-lg cursor-pointer transition-all duration-200 border border-dark-border/50 hover:border-accent/50", onClick: () => navigate(`/project/${task.project?.id}`), initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, transition: { delay: idx * 0.1 }, children: _jsxs("div", { className: "flex items-start justify-between", children: [_jsxs("div", { className: "flex-1", children: [_jsx("p", { className: "text-gray-900 dark:text-white font-medium group-hover:text-accent transition-colors", children: task.title }), _jsx("p", { className: "text-sm text-gray-500 dark:text-gray-400 mt-1", children: task.project?.name })] }), _jsx("div", { className: "flex gap-2 items-center", children: _jsx("span", { className: `px-2 py-1 text-xs font-semibold rounded-full ${task.priority === 'High' ? 'bg-red-500/20 text-red-400' :
                                                                    task.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                                                        'bg-green-500/20 text-green-400'}`, children: task.priority || 'Normal' }) })] }) }, task.id)))) })] }) }), _jsxs(motion.div, { className: "card-glass flex flex-col items-center justify-center", variants: itemVariants, initial: "hidden", animate: "visible", children: [_jsxs("div", { className: "relative w-32 h-32 mb-6", children: [_jsxs("svg", { className: "w-full h-full", viewBox: "0 0 100 100", children: [_jsx("circle", { cx: "50", cy: "50", r: "45", fill: "none", stroke: "rgba(99, 102, 241, 0.1)", strokeWidth: "8" }), _jsx("circle", { cx: "50", cy: "50", r: "45", fill: "none", stroke: "url(#progressGradient)", strokeWidth: "8", strokeDasharray: `${(stats.completedThisWeek / 20) * 283} 283`, strokeLinecap: "round", style: { transition: 'stroke-dasharray 0.5s ease' } }), _jsx("defs", { children: _jsxs("linearGradient", { id: "progressGradient", x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [_jsx("stop", { offset: "0%", stopColor: "#818CF8" }), _jsx("stop", { offset: "100%", stopColor: "#6366F1" })] }) })] }), _jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: _jsxs("div", { className: "text-center", children: [_jsxs("p", { className: "text-2xl font-bold text-gray-900 dark:text-white", children: [Math.min(100, (stats.completedThisWeek / 20) * 100).toFixed(0), "%"] }), _jsx("p", { className: "text-xs text-gray-500 dark:text-gray-400", children: "Complete" })] }) })] }), _jsxs("p", { className: "text-sm text-gray-600 dark:text-gray-400 text-center", children: [stats.completedThisWeek, " tasks completed this week"] })] })] })] }))] }));
}
export default Dashboard;
