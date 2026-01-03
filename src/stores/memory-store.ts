/**
 * OmniLLM - Memory Store
 *
 * Manages memories CRUD operations.
 *
 * @see PRD.md F002: Memory Management
 */

import { create } from 'zustand';

interface Memory {
  id: string;
  title: string;
  content: string;
  category: 'personal' | 'professional' | 'preferences' | 'facts' | 'other';
  tags: string[];
  tokenCount: number;
  createdAt: string;
  updatedAt: string;
}

interface MemoryState {
  memories: Memory[];
  searchQuery: string;
  isLoading: boolean;

  // Actions
  setMemories: (memories: Memory[]) => void;
  addMemory: (memory: Memory) => void;
  updateMemory: (id: string, updates: Partial<Memory>) => void;
  deleteMemory: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setLoading: (loading: boolean) => void;

  // Async actions (communicate with main process)
  fetchMemories: () => Promise<void>;
  createMemory: (memory: Omit<Memory, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
}

export const useMemoryStore = create<MemoryState>((set, get) => ({
  memories: [],
  searchQuery: '',
  isLoading: false,

  setMemories: (memories) => set({ memories }),

  addMemory: (memory) =>
    set((state) => ({
      memories: [...state.memories, memory],
    })),

  updateMemory: (id, updates) =>
    set((state) => ({
      memories: state.memories.map((m) =>
        m.id === id ? { ...m, ...updates, updatedAt: new Date().toISOString() } : m
      ),
    })),

  deleteMemory: (id) =>
    set((state) => ({
      memories: state.memories.filter((m) => m.id !== id),
    })),

  setSearchQuery: (query) => set({ searchQuery: query }),

  setLoading: (loading) => set({ isLoading: loading }),

  fetchMemories: async () => {
    set({ isLoading: true });
    try {
      // TODO [F002]: Fetch from IPC
      const memories = await window.omnillm?.memories?.list() || [];
      set({ memories });
    } catch (error) {
      console.error('Failed to fetch memories:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  createMemory: async (memory) => {
    try {
      // TODO [F002]: Create via IPC
      const result = await window.omnillm?.memories?.create(memory);
      if (result?.success && result?.id) {
        get().addMemory({
          ...memory,
          id: result.id,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }
    } catch (error) {
      console.error('Failed to create memory:', error);
    }
  },
}));
