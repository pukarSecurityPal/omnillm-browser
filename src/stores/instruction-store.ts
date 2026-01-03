/**
 * OmniLLM - Instruction Store
 *
 * Manages instructions CRUD operations.
 *
 * @see PRD.md F003: Instructions Management
 */

import { create } from 'zustand';

interface Instruction {
  id: string;
  title: string;
  content: string;
  scope: 'global' | 'project' | 'prompt';
  priority: number;
  projectId?: string;
  isActive: boolean;
  tokenCount: number;
  createdAt: string;
  updatedAt: string;
}

interface InstructionState {
  instructions: Instruction[];
  searchQuery: string;
  isLoading: boolean;

  // Actions
  setInstructions: (instructions: Instruction[]) => void;
  addInstruction: (instruction: Instruction) => void;
  updateInstruction: (id: string, updates: Partial<Instruction>) => void;
  deleteInstruction: (id: string) => void;
  setSearchQuery: (query: string) => void;
  toggleActive: (id: string) => void;

  // Async actions
  fetchInstructions: () => Promise<void>;
}

export const useInstructionStore = create<InstructionState>((set) => ({
  instructions: [],
  searchQuery: '',
  isLoading: false,

  setInstructions: (instructions) => set({ instructions }),

  addInstruction: (instruction) =>
    set((state) => ({
      instructions: [...state.instructions, instruction],
    })),

  updateInstruction: (id, updates) =>
    set((state) => ({
      instructions: state.instructions.map((i) =>
        i.id === id ? { ...i, ...updates, updatedAt: new Date().toISOString() } : i
      ),
    })),

  deleteInstruction: (id) =>
    set((state) => ({
      instructions: state.instructions.filter((i) => i.id !== id),
    })),

  setSearchQuery: (query) => set({ searchQuery: query }),

  toggleActive: (id) =>
    set((state) => ({
      instructions: state.instructions.map((i) =>
        i.id === id ? { ...i, isActive: !i.isActive } : i
      ),
    })),

  fetchInstructions: async () => {
    set({ isLoading: true });
    try {
      // TODO [F003]: Fetch from IPC
      const instructions = await window.omnillm?.instructions?.list() || [];
      set({ instructions });
    } catch (error) {
      console.error('Failed to fetch instructions:', error);
    } finally {
      set({ isLoading: false });
    }
  },
}));
