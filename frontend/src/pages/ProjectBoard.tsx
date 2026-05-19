import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { projectAPI } from '../services/api';
import { useProjectStore } from '../store/projectStore';
import { joinProject, subscribeToTaskUpdates } from '../services/websocket';
import KanbanBoard from '../components/KanbanBoard';
import toast from 'react-hot-toast';

function ProjectBoard() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { selectedProject, setSelectedProject } = useProjectStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchProject = async () => {
      try {
        const response = await projectAPI.getProject(id);
        setSelectedProject(response.data.data);
        joinProject(id);
        subscribeToTaskUpdates(() => {
          fetchProject();
        });
      } catch (error) {
        toast.error('Failed to load project');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  if (loading) return <div className="container py-8">Loading...</div>;
  if (!selectedProject) return <div className="container py-8">Project not found</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="container flex justify-between items-center py-4">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/')} className="text-blue-600 hover:text-blue-800">← Back</button>
            <h1 className="text-2xl font-bold">{selectedProject.name}</h1>
          </div>
        </div>
      </nav>

      <main className="container py-8">
        <KanbanBoard project={selectedProject} />
      </main>
    </div>
  );
}

export default ProjectBoard;