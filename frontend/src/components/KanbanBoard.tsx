import { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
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

function KanbanBoard({ project, onTasksChange }: { project: any; onTasksChange?: () => void }) {
  const [showNewTask, setShowNewTask] = useState(false);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [tasks, setTasks] = useState(project.tasks || []);
  const [newTaskColumn, setNewTaskColumn] = useState<string | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  useEffect(() => {
    setTasks(project.tasks || []);
  }, [project.tasks]);

  useEffect(() => {
    const handleShortcut = () => setShowNewTask(true);
    window.addEventListener('shortcut:new-task', handleShortcut);
    return () => window.removeEventListener('shortcut:new-task', handleShortcut);
  }, []);

  const handleCreateTask = async (title: string, description: string) => {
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
    } catch {
      toast.error('Failed to create task');
    }
  };

  const handleQuickAddTask = async (status: string) => {
    if (!newTaskTitle.trim()) return;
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
    } catch {
      toast.error('Failed to create task');
    }
  };

  const handleUpdateTask = async (taskId: string, updates: any) => {
    try {
      const response = await taskAPI.updateTask(taskId, updates);
      setTasks(tasks.map((t: any) => (t.id === taskId ? response.data.data : t)));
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
    } catch {
      toast.error('Failed to update task');
    }
  };

  const handleDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const task = tasks.find((t: any) => t.id === draggableId);
    if (task && source.droppableId !== destination.droppableId) {
      handleUpdateTask(draggableId, { status: destination.droppableId });
    }
  };

  const handleTaskUpdated = (updated: any) => {
    setTasks(tasks.map((t: any) => (t.id === updated.id ? updated : t)));
    setSelectedTask(updated);
    onTasksChange?.();
  };

  const groupedTasks = STATUSES.reduce((acc, status) => {
    acc[status.key] = tasks.filter((t: any) => t.status === status.key);
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Project Board</h1>
        </div>
        <button type="button" onClick={() => setShowNewTask(true)} className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          New Task
        </button>
      </div>

      {showNewTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40 backdrop-blur-sm">
          <motion.div
            className="bg-dark-card rounded-xl p-8 w-full max-w-md border border-dark-border"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Create New Task</h2>
            <TaskModal onClose={() => setShowNewTask(false)} onSubmit={handleCreateTask} />
          </motion.div>
        </div>
      )}

      {/* Kanban Board */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto pb-4" layout>
          {STATUSES.map((status) => (
            <motion.div
              key={status.key}
              className="card-glass flex flex-col min-h-[600px] rounded-xl overflow-hidden"
              layout
            >
              {/* Column Header */}
              <div className={`bg-gradient-to-r ${status.color} p-4 text-white`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{status.icon}</span>
                    <div>
                      <h3 className="font-bold">{status.label}</h3>
                      <motion.span
                        className="text-xs opacity-90 inline-block bg-white/20 px-2 py-1 rounded mt-1"
                        key={groupedTasks[status.key].length}
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                      >
                        {groupedTasks[status.key].length}
                      </motion.span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tasks List */}
              <Droppable droppableId={status.key}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`flex-1 p-4 space-y-3 overflow-y-auto transition-colors ${
                      snapshot.isDraggingOver ? 'bg-accent/10' : ''
                    }`}
                  >
                    <AnimatePresence>
                      {groupedTasks[status.key].map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="transition-all"
                              style={{
                                ...provided.draggableProps.style,
                                opacity: snapshot.isDragging ? 0.5 : 1,
                              }}
                            >
                              <div
                                className="cursor-grab active:cursor-grabbing"
                                onClick={() => setSelectedTask(task)}
                              >
                                <TaskCard
                                  task={task}
                                  onClick={() => setSelectedTask(task)}
                                  onStatusChange={(newStatus: string) =>
                                    handleUpdateTask(task.id, { status: newStatus })
                                  }
                                />
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                    </AnimatePresence>

                    {provided.placeholder}

                    {/* Quick Add Task */}
                    {newTaskColumn === status.key ? (
                      <motion.div
                        className="bg-dark-border/30 border border-dark-border rounded-lg p-3 space-y-2"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <input
                          type="text"
                          autoFocus
                          placeholder="Task title..."
                          value={newTaskTitle}
                          onChange={(e) => setNewTaskTitle(e.target.value)}
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              handleQuickAddTask(status.key);
                            }
                          }}
                          className="w-full px-3 py-2 bg-dark-border/50 border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 text-sm"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleQuickAddTask(status.key)}
                            className="flex-1 bg-accent hover:bg-accent-light text-white text-sm font-medium py-2 rounded transition-colors"
                          >
                            Add
                          </button>
                          <button
                            onClick={() => {
                              setNewTaskColumn(null);
                              setNewTaskTitle('');
                            }}
                            className="flex-1 bg-dark-border hover:bg-dark-border/80 text-gray-400 text-sm font-medium py-2 rounded transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <button
                        onClick={() => setNewTaskColumn(status.key)}
                        className="w-full p-3 text-gray-600 dark:text-gray-400 hover:text-accent dark:hover:text-accent hover:bg-dark-border/30 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 font-medium text-sm"
                      >
                        <Plus size={16} />
                        Add Task
                      </button>
                    )}
                  </div>
                )}
              </Droppable>
            </motion.div>
          ))}
        </motion.div>
      </DragDropContext>

      {/* Task Detail Panel */}
      {selectedTask && (
        <TaskDetailPanel
          task={selectedTask}
          members={project.members || []}
          ownerId={project.ownerId}
          onClose={() => setSelectedTask(null)}
          onTaskUpdated={handleTaskUpdated}
        />
      )}
    </div>
  );
}

export default KanbanBoard;

