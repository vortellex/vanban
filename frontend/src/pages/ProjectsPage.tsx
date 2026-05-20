import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProjectStore } from '../store/projectStore';
import { projectAPI } from '../services/api';
import toast from 'react-hot-toast';
import { Plus, LayoutGrid, List } from 'lucide-react';
import { motion } from 'framer-motion';

interface Project {
  id: string;
  name: string;
  description: string;
  tasks?: any[];
}

export default function ProjectsPage() {
  const navigate = useNavigate();
  const { projects, setProjects } = useProjectStore();
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showNewProject, setShowNewProject] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [projectDesc, setProjectDesc] = useState('');
  const [filter, setFilter] = useState<'all' | 'mine' | 'shared'>('all');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await projectAPI.getProjects();
        setProjects(response.data.data || []);
      } catch (error) {
        toast.error('Failed to fetch projects');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await projectAPI.createProject(projectName, projectDesc);
      setProjects([...projects, response.data.data]);
      setProjectName('');
      setProjectDesc('');
      setShowNewProject(false);
      toast.success('Project created!');
    } catch (error) {
      toast.error('Failed to create project');
    }
  };

  const getGradientColor = (projectName: string) => {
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

  const completedTasks = (project: Project) => {
    return project.tasks?.filter(t => t.status === 'Done').length || 0;
  };

  const progressPercent = (project: Project) => {
    const total = project.tasks?.length || 0;
    if (total === 0) return 0;
    return Math.round((completedTasks(project) / total) * 100);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Projects</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your collaborative projects</p>
        </div>
        <button
          onClick={() => setShowNewProject(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          New Project
        </button>
      </div>

      {/* Filters and View Toggle */}
      <div className="flex items-center justify-between mb-6 gap-4">
        <div className="flex gap-2">
          {(['all', 'mine', 'shared'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                filter === f
                  ? 'bg-accent text-white'
                  : 'bg-gray-200 dark:bg-dark-card text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-dark-border'
              }`}
            >
              {f === 'all' ? 'All Projects' : f === 'mine' ? 'My Projects' : 'Shared with Me'}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-accent text-white' : 'bg-gray-200 dark:bg-dark-card'}`}
          >
            <LayoutGrid size={20} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-accent text-white' : 'bg-gray-200 dark:bg-dark-card'}`}
          >
            <List size={20} />
          </button>
        </div>
      </div>

      {/* New Project Form */}
      {showNewProject && (
        <motion.div
          className="card-glass mb-8 max-w-lg"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <form onSubmit={handleCreateProject}>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Project Name</label>
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                required
                className="w-full px-4 py-2 bg-dark-border/50 border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={projectDesc}
                onChange={(e) => setProjectDesc(e.target.value)}
                className="w-full px-4 py-2 bg-dark-border/50 border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn-primary">
                Create Project
              </button>
              <button
                type="button"
                onClick={() => setShowNewProject(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Projects Grid/List */}
      {loading ? (
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-16">
          <div className="inline-block p-4 bg-gray-200 dark:bg-dark-card rounded-full mb-4">
            <Plus size={32} className="text-gray-500 dark:text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No projects yet</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">Create your first project to get started</p>
          <button
            onClick={() => setShowNewProject(true)}
            className="btn-primary"
          >
            Create Project
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              className="card-glass overflow-hidden group cursor-pointer"
              onClick={() => navigate(`/project/${project.id}`)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              {/* Gradient Header */}
              <div className={`h-32 bg-gradient-to-br ${getGradientColor(project.name)} relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full -mr-20 -mt-20"></div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 -mt-8 relative z-10">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-accent transition-colors">
                  {project.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Stats */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-3">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Tasks</p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        {project.tasks?.length || 0}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Done</p>
                      <p className="text-lg font-bold text-green-500">
                        {completedTasks(project)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-medium text-gray-600 dark:text-gray-400">Progress</p>
                    <p className="text-xs font-bold text-gray-900 dark:text-white">{progressPercent(project)}%</p>
                  </div>
                  <div className="w-full h-2 bg-gray-300 dark:bg-dark-border rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent(project)}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    ></motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="card-glass p-4 flex items-center justify-between cursor-pointer group"
              onClick={() => navigate(`/project/${project.id}`)}
              whileHover={{ x: 8 }}
            >
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-accent transition-colors">
                  {project.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{project.description}</p>
              </div>
              <div className="flex items-center gap-8">
                <div className="text-right">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Progress</p>
                  <p className="font-bold text-accent">{progressPercent(project)}%</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Tasks</p>
                  <p className="font-bold text-gray-900 dark:text-white">{project.tasks?.length || 0}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
