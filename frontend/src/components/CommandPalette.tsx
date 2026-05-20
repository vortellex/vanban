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
  const inputRef = useRef<HTMLInputElement>(null);

  const projectItems = useMemo(() => {
    return projects.map((project) => ({
      id: `project-${project.id}`,
      section: 'Projects' as const,
      title: project.name,
      description: project.description || 'Project',
      action: () => navigate(`/project/${project.id}`),
    }));
  }, [projects, navigate]);

  const taskItems = useMemo(() => {
    const allTasks = projects.flatMap((project) =>
      (project.tasks || []).map((task) => ({
        ...task,
        projectName: project.name,
        projectId: project.id,
      })),
    );
    return allTasks.map((task) => ({
      id: `task-${task.id}`,
      section: 'Tasks' as const,
      title: task.title,
      description: `${task.projectName} • ${task.status.replace('-', ' ')}`,
      action: () => navigate(`/project/${task.projectId}`),
    }));
  }, [projects, navigate]);

  const memberItems = useMemo(() => {
    const members = selectedProject?.members?.map((member) => member.user).filter(Boolean) || [];
    if (user) members.unshift(user);
    const uniqueMembers = Array.from(new Map(members.map((m: any) => [m.id, m])).values());
    return uniqueMembers.map((member: any) => ({
      id: `member-${member.id}`,
      section: 'Members' as const,
      title: member.username,
      description: member.email || 'Team member',
      action: () => navigate('/team'),
    }));
  }, [selectedProject?.members, user, navigate]);

  const allItems = useMemo(() => [...projectItems, ...taskItems, ...memberItems], [projectItems, taskItems, memberItems]);

  const filteredItems = useMemo(() => {
    if (!query.trim()) return allItems.slice(0, 8);
    const lower = query.toLowerCase();
    return allItems.filter((item) =>
      item.title.toLowerCase().includes(lower) || item.description.toLowerCase().includes(lower),
    ).slice(0, 10);
  }, [allItems, query]);

  useEffect(() => {
    if (isPaletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [isPaletteOpen]);

  useEffect(() => {
    if (!isPaletteOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, filteredItems.length - 1));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (event.key === 'Enter') {
        event.preventDefault();
        filteredItems[selectedIndex]?.action();
        closePalette();
      } else if (event.key === 'Escape') {
        closePalette();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredItems, selectedIndex, closePalette, isPaletteOpen]);

  if (!isPaletteOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="w-full max-w-2xl bg-white dark:bg-dark-card rounded-3xl border border-dark-border shadow-2xl overflow-hidden"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        <div className="p-5 border-b border-dark-border flex items-center gap-3">
          <Search className="text-gray-500" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tasks, projects, members..."
            className="w-full bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400"
          />
          <button onClick={closePalette} className="text-gray-400 hover:text-white">
            Esc
          </button>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {filteredItems.length === 0 ? (
            <div className="p-6 text-center text-gray-500">No results found.</div>
          ) : (
            filteredItems.map((item, index) => {
              const Icon = labelMap[item.section].icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    item.action();
                    closePalette();
                  }}
                  className={`w-full text-left px-5 py-4 border-b border-dark-border hover:bg-gray-100 dark:hover:bg-dark-border transition-all ${
                    index === selectedIndex ? 'bg-gray-100 dark:bg-dark-border' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-gray-200 dark:bg-dark-bg p-2 rounded-xl">
                      <Icon size={18} className="text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white">{item.title}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
                    </div>
                    <ArrowRight size={18} className="text-gray-400" />
                  </div>
                </button>
              );
            })
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
