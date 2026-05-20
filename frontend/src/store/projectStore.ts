import { create } from 'zustand';

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'in-review' | 'done';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assigneeId?: string;
  projectId: string;
  createdAt: string;
}

interface ProjectMember {
  id: string;
  userId: string;
  role: string;
  user?: { id: string; username: string; email: string };
}

interface Project {
  id: string;
  name: string;
  description: string;
  tasks: Task[];
  members?: ProjectMember[];
  ownerId: string;
  createdAt: string;
}

interface ProjectStore {
  projects: Project[];
  selectedProject: Project | null;
  setProjects: (projects: Project[]) => void;
  setSelectedProject: (project: Project) => void;
  addTask: (task: Task) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
}

export const useProjectStore = create<ProjectStore>((set) => ({
  projects: [],
  selectedProject: null,
  setProjects: (projects) => set({ projects }),
  setSelectedProject: (project) => set({ selectedProject: project }),
  addTask: (task) => set((state) => {
    if (state.selectedProject) {
      return {
        selectedProject: {
          ...state.selectedProject,
          tasks: [...state.selectedProject.tasks, task]
        }
      };
    }
    return state;
  }),
  updateTask: (taskId, updates) => set((state) => {
    if (state.selectedProject) {
      return {
        selectedProject: {
          ...state.selectedProject,
          tasks: state.selectedProject.tasks.map(t => t.id === taskId ? { ...t, ...updates } : t)
        }
      };
    }
    return state;
  })
}));