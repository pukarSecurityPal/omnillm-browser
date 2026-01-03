/**
 * OmniLLM - Project Store
 *
 * Manages projects and current project selection.
 *
 * @see PRD.md F007: Project Management
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Project {
  id: string;
  name: string;
  description?: string;
  color: string;
  icon: string;
  defaultModels: string[];
  isDeletable: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ProjectState {
  projects: Project[];
  currentProjectId: string;
  isLoading: boolean;

  // Computed
  currentProject: Project | null;

  // Actions
  setProjects: (projects: Project[]) => void;
  setCurrentProject: (projectId: string) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  // Async actions
  fetchProjects: () => Promise<void>;
}

// Default projects
const defaultProjects: Project[] = [
  {
    id: 'personal',
    name: 'Personal',
    description: 'Default project for personal prompts',
    color: '#3B82F6',
    icon: '🏠',
    defaultModels: [],
    isDeletable: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'quick',
    name: 'Quick Prompts',
    description: 'One-off queries without project context',
    color: '#F59E0B',
    icon: '⚡',
    defaultModels: [],
    isDeletable: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const useProjectStore = create<ProjectState>()(
  persist(
    (set, get) => ({
      projects: defaultProjects,
      currentProjectId: 'personal',
      isLoading: false,

      get currentProject() {
        return get().projects.find((p) => p.id === get().currentProjectId) || null;
      },

      setProjects: (projects) => set({ projects }),

      setCurrentProject: (projectId) => set({ currentProjectId: projectId }),

      addProject: (project) =>
        set((state) => ({
          projects: [...state.projects, project],
        })),

      updateProject: (id, updates) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
          ),
        })),

      deleteProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id || !p.isDeletable),
          currentProjectId:
            state.currentProjectId === id ? 'personal' : state.currentProjectId,
        })),

      fetchProjects: async () => {
        set({ isLoading: true });
        try {
          // TODO [F007]: Fetch from IPC
          const projects = await window.omnillm?.projects?.list() || defaultProjects;
          set({ projects });
        } catch (error) {
          console.error('Failed to fetch projects:', error);
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: 'omnillm-projects',
      partialize: (state) => ({
        currentProjectId: state.currentProjectId,
      }),
    }
  )
);
