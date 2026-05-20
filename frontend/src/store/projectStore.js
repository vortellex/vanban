import { create } from 'zustand';
export const useProjectStore = create((set) => ({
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
