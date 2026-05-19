import { useState } from 'react';
import { taskAPI } from '../services/api';
import TaskCard from './TaskCard';
import TaskModal from './TaskModal';
import toast from 'react-hot-toast';

const STATUSES = ['todo', 'in-progress', 'in-review', 'done'];

function KanbanBoard({ project }: any) {
  const [showNewTask, setShowNewTask] = useState(false);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [tasks, setTasks] = useState(project.tasks || []);

  const handleCreateTask = async (title: string, description: string) => {
    try {
      const response = await taskAPI.createTask({
        title,
        description,
        projectId: project.id,
        status: 'todo'
      });
      setTasks([...tasks, response.data.data]);
      setShowNewTask(false);
      toast.success('Task created!');
    } catch (error) {
      toast.error('Failed to create task');
    }
  };

  const handleUpdateTask = async (taskId: string, updates: any) => {
    try {
      await taskAPI.updateTask(taskId, updates);
      setTasks(tasks.map(t => t.id === taskId ? { ...t, ...updates } : t));
      toast.success('Task updated!');
    } catch (error) {
      toast.error('Failed to update task');
    }
  };

  const groupedTasks = STATUSES.reduce((acc, status) => {
    acc[status] = tasks.filter(t => t.status === status);
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <div>
      <button onClick={() => setShowNewTask(true)} className="btn-primary mb-8">
        + New Task
      </button>

      {showNewTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">New Task</h2>
            <TaskModal onClose={() => setShowNewTask(false)} onSubmit={handleCreateTask} />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATUSES.map((status) => (
          <div key={status} className="bg-white rounded-lg p-4 shadow-md">
            <h3 className="font-bold mb-4 capitalize">{status.replace('-', ' ')}</h3>
            <div className="space-y-3">
              {groupedTasks[status].map((task) => (
                <TaskCard key={task.id} task={task} onClick={() => setSelectedTask(task)} onStatusChange={(newStatus) => handleUpdateTask(task.id, { status: newStatus })} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-96 overflow-y-auto">
            <button onClick={() => setSelectedTask(null)} className="text-gray-500 hover:text-gray-700 float-right">✕</button>
            <h2 className="text-2xl font-bold mb-4">{selectedTask.title}</h2>
            <p className="text-gray-600 mb-4">{selectedTask.description}</p>
            <p className="text-sm text-gray-500">Status: {selectedTask.status}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default KanbanBoard;