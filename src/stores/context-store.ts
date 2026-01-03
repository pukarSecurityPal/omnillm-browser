/**
 * OmniLLM - Context Store
 *
 * Manages contexts CRUD operations.
 *
 * @see PRD.md F004: Context Management
 */

import { create } from 'zustand';

interface Context {
  id: string;
  title: string;
  content: string;
  projectId: string;
  sourceType: 'manual' | 'file_upload' | 'url_import' | 'clipboard';
  sourceReference?: string;
  tags: string[];
  tokenCount: number;
  createdAt: string;
  updatedAt: string;
}

interface ContextState {
  contexts: Context[];
  searchQuery: string;
  isLoading: boolean;

  // Actions
  setContexts: (contexts: Context[]) => void;
  addContext: (context: Context) => void;
  updateContext: (id: string, updates: Partial<Context>) => void;
  deleteContext: (id: string) => void;
  setSearchQuery: (query: string) => void;

  // Async actions
  fetchContexts: (projectId: string) => Promise<void>;
}

export const useContextStore = create<ContextState>((set) => ({
  contexts: [],
  searchQuery: '',
  isLoading: false,

  setContexts: (contexts) => set({ contexts }),

  addContext: (context) =>
    set((state) => ({
      contexts: [...state.contexts, context],
    })),

  updateContext: (id, updates) =>
    set((state) => ({
      contexts: state.contexts.map((c) =>
        c.id === id ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c
      ),
    })),

  deleteContext: (id) =>
    set((state) => ({
      contexts: state.contexts.filter((c) => c.id !== id),
    })),

  setSearchQuery: (query) => set({ searchQuery: query }),

  fetchContexts: async (projectId: string) => {
    set({ isLoading: true });
    try {
      // TODO [F004]: Fetch from IPC
      const contexts = await window.omnillm?.contexts?.list(projectId) || [];
      set({ contexts });
    } catch (error) {
      console.error('Failed to fetch contexts:', error);
    } finally {
      set({ isLoading: false });
    }
  },
}));
