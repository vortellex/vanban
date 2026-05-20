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
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { selectedProject, setSelectedProject } = useProjectStore();
  const [loading, setLoading] = useState(true);

  const fetchProject = useCallback(async () => {
    if (!id) return;
    try {
      const response = await projectAPI.getProject(id);
      setSelectedProject(response.data.data);
    } catch {
      toast.error('Failed to load project');
      navigate('/');
    } finally {
      setLoading(false);
    }
  }, [id, navigate, setSelectedProject]);

  useEffect(() => {
    if (!id) return;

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
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
      </div>
    );
  }

  if (!selectedProject) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Project not found</h1>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-white dark:bg-dark-bg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card">
        <div className="px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="p-2 hover:bg-gray-100 dark:hover:bg-dark-border rounded-lg transition-colors"
              title="Back to dashboard"
            >
              <ArrowLeft size={20} className="text-gray-600 dark:text-gray-400" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {selectedProject.name}
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {selectedProject.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Members Section */}
      <div className="px-8 py-6 border-b border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card">
        <ProjectMembers
          projectId={selectedProject.id}
          ownerId={selectedProject.ownerId}
          currentUserId={user?.id || ''}
          members={selectedProject.members || []}
          onMemberAdded={fetchProject}
        />
      </div>

      {/* Kanban Board */}
      <KanbanBoard project={selectedProject} onTasksChange={fetchProject} />
    </motion.div>
  );
}

export default ProjectBoard;

