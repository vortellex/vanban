import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useProjectStore } from '../store/projectStore';
import { taskAPI } from '../services/api';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

export default function MyTasksPage() {
  const { user } = useAuthStore();
  const { projects } = useProjectStore();
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<'all' | 'todo' | 'inprogress' | 'done'>('all');

  useEffect(() => {
    const fetchMyTasks = async () => {
      try {
        let myTasks: any[] = [];
        for (const project of projects) {
          try {
            const response = await taskAPI.getProjectTasks(project.id);
            const projectTasks = response.data.data || [];
            myTasks = [...myTasks, ...projectTasks.filter((t: any) => t.assigneeId === user?.id)];
          } catch (error) {
            // Skip
          }
        }
        setTasks(myTasks);
      } catch (error) {
        toast.error('Failed to load tasks');
      } finally {
        setLoading(false);
      }
    };

    if (projects.length > 0) {
      fetchMyTasks();
    } else {
      setLoading(false);
    }
  }, [projects]);

  const filteredTasks = tasks.filter((task) => {
    if (filterStatus === 'all') return true;
    if (filterStatus === 'todo') return task.status === 'Todo';
    if (filterStatus === 'inprogress') return task.status === 'In Progress';
    if (filterStatus === 'done') return task.status === 'Done';
    return true;
  });

  const statuses = ['all', 'todo', 'inprogress', 'done'] as const;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">My Tasks</h1>
        <p className="text-gray-600 dark:text-gray-400">Tasks assigned to you across all projects</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-8">
        {statuses.map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              filterStatus === status
                ? 'bg-accent text-white'
                : 'bg-gray-200 dark:bg-dark-card text-gray-700 dark:text-gray-300'
            }`}
          >
            {status === 'all' ? 'All' : status === 'todo' ? 'To Do' : status === 'inprogress' ? 'In Progress' : 'Done'}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
        </div>
      ) : (
        <motion.div className="space-y-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">No tasks in this status</p>
            </div>
          ) : (
            filteredTasks.map((task, idx) => (
              <motion.div
                key={task.id}
                className="card-glass p-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{task.title}</h3>
                <div className="flex items-center gap-4">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    task.status === 'Todo' ? 'bg-blue-500/20 text-blue-400' :
                    task.status === 'In Progress' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {task.status}
                  </span>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    task.priority === 'High' ? 'bg-red-500/20 text-red-400' :
                    task.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {task.priority || 'Normal'}
                  </span>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>
      )}
    </div>
  );
}
