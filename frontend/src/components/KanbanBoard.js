import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { taskAPI } from '../services/api';
import TaskCard from './TaskCard';
import TaskModal from './TaskModal';
import TaskDetailPanel from './TaskDetailPanel';
import toast from 'react-hot-toast';
import { Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
const STATUSES = [
    { key: 'todo', label: 'To Do', color: 'from-blue-500 to-blue-600', icon: '📋' },
    { key: 'in-progress', label: 'In Progress', color: 'from-orange-500 to-orange-600', icon: '🚀' },
    { key: 'in-review', label: 'In Review', color: 'from-purple-500 to-purple-600', icon: '👀' },
    { key: 'done', label: 'Done', color: 'from-green-500 to-green-600', icon: '✅' },
];
function KanbanBoard({ project, onTasksChange }) {
    const [showNewTask, setShowNewTask] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const [tasks, setTasks] = useState(project.tasks || []);
    const [newTaskColumn, setNewTaskColumn] = useState(null);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    useEffect(() => {
        setTasks(project.tasks || []);
    }, [project.tasks]);
    useEffect(() => {
        const handleShortcut = () => setShowNewTask(true);
        window.addEventListener('shortcut:new-task', handleShortcut);
        return () => window.removeEventListener('shortcut:new-task', handleShortcut);
    }, []);
    const handleCreateTask = async (title, description) => {
        try {
            const response = await taskAPI.createTask({
                title,
                description,
                projectId: project.id,
                status: 'todo',
            });
            setTasks([...tasks, response.data.data]);
            setShowNewTask(false);
            toast.success('Task created!');
            onTasksChange?.();
        }
        catch {
            toast.error('Failed to create task');
        }
    };
    const handleQuickAddTask = async (status) => {
        if (!newTaskTitle.trim())
            return;
        try {
            const response = await taskAPI.createTask({
                title: newTaskTitle,
                description: '',
                projectId: project.id,
                status,
            });
            setTasks([...tasks, response.data.data]);
            setNewTaskTitle('');
            setNewTaskColumn(null);
            toast.success('Task created!');
            onTasksChange?.();
        }
        catch {
            toast.error('Failed to create task');
        }
    };
    const handleUpdateTask = async (taskId, updates) => {
        try {
            const response = await taskAPI.updateTask(taskId, updates);
            setTasks(tasks.map((t) => (t.id === taskId ? response.data.data : t)));
            if (selectedTask?.id === taskId) {
                setSelectedTask(response.data.data);
            }
            // Confetti on task completion
            if (updates.status === 'done' && selectedTask?.status !== 'done') {
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 },
                });
            }
            onTasksChange?.();
        }
        catch {
            toast.error('Failed to update task');
        }
    };
    const handleDragEnd = (result) => {
        const { source, destination, draggableId } = result;
        if (!destination)
            return;
        if (source.droppableId === destination.droppableId && source.index === destination.index)
            return;
        const task = tasks.find((t) => t.id === draggableId);
        if (task && source.droppableId !== destination.droppableId) {
            handleUpdateTask(draggableId, { status: destination.droppableId });
        }
    };
    const handleTaskUpdated = (updated) => {
        setTasks(tasks.map((t) => (t.id === updated.id ? updated : t)));
        setSelectedTask(updated);
        onTasksChange?.();
    };
    const groupedTasks = STATUSES.reduce((acc, status) => {
        acc[status.key] = tasks.filter((t) => t.status === status.key);
        return acc;
    }, {});
    return (_jsxs("div", { className: "p-8", children: [_jsxs("div", { className: "flex items-center justify-between mb-8", children: [_jsx("div", { children: _jsx("h1", { className: "text-3xl font-bold text-gray-900 dark:text-white", children: "Project Board" }) }), _jsxs("button", { type: "button", onClick: () => setShowNewTask(true), className: "btn-primary flex items-center gap-2", children: [_jsx(Plus, { size: 20 }), "New Task"] })] }), showNewTask && (_jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40 backdrop-blur-sm", children: _jsxs(motion.div, { className: "bg-dark-card rounded-xl p-8 w-full max-w-md border border-dark-border", initial: { scale: 0.9, opacity: 0 }, animate: { scale: 1, opacity: 1 }, exit: { scale: 0.9, opacity: 0 }, children: [_jsx("h2", { className: "text-2xl font-bold mb-6 text-gray-900 dark:text-white", children: "Create New Task" }), _jsx(TaskModal, { onClose: () => setShowNewTask(false), onSubmit: handleCreateTask })] }) })), _jsx(DragDropContext, { onDragEnd: handleDragEnd, children: _jsx(motion.div, { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto pb-4", layout: true, children: STATUSES.map((status) => (_jsxs(motion.div, { className: "card-glass flex flex-col min-h-[600px] rounded-xl overflow-hidden", layout: true, children: [_jsx("div", { className: `bg-gradient-to-r ${status.color} p-4 text-white`, children: _jsx("div", { className: "flex items-center justify-between", children: _jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: "text-2xl", children: status.icon }), _jsxs("div", { children: [_jsx("h3", { className: "font-bold", children: status.label }), _jsx(motion.span, { className: "text-xs opacity-90 inline-block bg-white/20 px-2 py-1 rounded mt-1", initial: { scale: 0.8 }, animate: { scale: 1 }, children: groupedTasks[status.key].length }, groupedTasks[status.key].length)] })] }) }) }), _jsx(Droppable, { droppableId: status.key, children: (provided, snapshot) => (_jsxs("div", { ref: provided.innerRef, ...provided.droppableProps, className: `flex-1 p-4 space-y-3 overflow-y-auto transition-colors ${snapshot.isDraggingOver ? 'bg-accent/10' : ''}`, children: [_jsx(AnimatePresence, { children: groupedTasks[status.key].map((task, index) => (_jsx(Draggable, { draggableId: task.id, index: index, children: (provided, snapshot) => (_jsx("div", { ref: provided.innerRef, ...provided.draggableProps, ...provided.dragHandleProps, className: "transition-all", style: {
                                                        ...provided.draggableProps.style,
                                                        opacity: snapshot.isDragging ? 0.5 : 1,
                                                    }, children: _jsx("div", { className: "cursor-grab active:cursor-grabbing", onClick: () => setSelectedTask(task), children: _jsx(TaskCard, { task: task, onClick: () => setSelectedTask(task), onStatusChange: (newStatus) => handleUpdateTask(task.id, { status: newStatus }) }) }) })) }, task.id))) }), provided.placeholder, newTaskColumn === status.key ? (_jsxs(motion.div, { className: "bg-dark-border/30 border border-dark-border rounded-lg p-3 space-y-2", initial: { opacity: 0, y: -10 }, animate: { opacity: 1, y: 0 }, children: [_jsx("input", { type: "text", autoFocus: true, placeholder: "Task title...", value: newTaskTitle, onChange: (e) => setNewTaskTitle(e.target.value), onKeyPress: (e) => {
                                                        if (e.key === 'Enter') {
                                                            handleQuickAddTask(status.key);
                                                        }
                                                    }, className: "w-full px-3 py-2 bg-dark-border/50 border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 text-sm" }), _jsxs("div", { className: "flex gap-2", children: [_jsx("button", { onClick: () => handleQuickAddTask(status.key), className: "flex-1 bg-accent hover:bg-accent-light text-white text-sm font-medium py-2 rounded transition-colors", children: "Add" }), _jsx("button", { onClick: () => {
                                                                setNewTaskColumn(null);
                                                                setNewTaskTitle('');
                                                            }, className: "flex-1 bg-dark-border hover:bg-dark-border/80 text-gray-400 text-sm font-medium py-2 rounded transition-colors", children: "Cancel" })] })] })) : (_jsxs("button", { onClick: () => setNewTaskColumn(status.key), className: "w-full p-3 text-gray-600 dark:text-gray-400 hover:text-accent dark:hover:text-accent hover:bg-dark-border/30 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 font-medium text-sm", children: [_jsx(Plus, { size: 16 }), "Add Task"] }))] })) })] }, status.key))) }) }), selectedTask && (_jsx(TaskDetailPanel, { task: selectedTask, members: project.members || [], ownerId: project.ownerId, onClose: () => setSelectedTask(null), onTaskUpdated: handleTaskUpdated }))] }));
}
export default KanbanBoard;
