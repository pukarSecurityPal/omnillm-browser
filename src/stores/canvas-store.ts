/**
 * OmniLLM - Canvas Store
 *
 * Manages canvas state including nodes, edges, and selections.
 *
 * @see PRD.md F005: Visual Canvas Prompt Composition
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Node, Edge } from '@xyflow/react';

interface CanvasState {
  // Nodes and edges
  nodes: Node[];
  edges: Edge[];

  // Selected providers for execution
  selectedProviders: string[];

  // Token counts
  totalTokens: number;

  // Actions
  addNode: (node: Node) => void;
  removeNode: (nodeId: string) => void;
  updateNode: (nodeId: string, data: Record<string, unknown>) => void;
  setNodes: (nodes: Node[]) => void;

  addEdge: (edge: Edge) => void;
  removeEdge: (edgeId: string) => void;
  setEdges: (edges: Edge[]) => void;

  toggleProvider: (providerId: string) => void;
  setSelectedProviders: (providers: string[]) => void;

  updateTotalTokens: (tokens: number) => void;

  // Clear canvas
  clearCanvas: () => void;
}

export const useCanvasStore = create<CanvasState>()(
  persist(
    (set) => ({
      nodes: [
        {
          id: 'prompt-1',
          type: 'prompt',
          position: { x: 400, y: 300 },
          data: { content: '' },
        },
      ],
      edges: [],
      selectedProviders: [],
      totalTokens: 0,

      addNode: (node) =>
        set((state) => ({
          nodes: [...state.nodes, node],
        })),

      removeNode: (nodeId) =>
        set((state) => ({
          nodes: state.nodes.filter((n) => n.id !== nodeId),
          edges: state.edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
        })),

      updateNode: (nodeId, data) =>
        set((state) => ({
          nodes: state.nodes.map((n) =>
            n.id === nodeId ? { ...n, data: { ...n.data, ...data } } : n
          ),
        })),

      setNodes: (nodes) => set({ nodes }),

      addEdge: (edge) =>
        set((state) => ({
          edges: [...state.edges, edge],
        })),

      removeEdge: (edgeId) =>
        set((state) => ({
          edges: state.edges.filter((e) => e.id !== edgeId),
        })),

      setEdges: (edges) => set({ edges }),

      toggleProvider: (providerId) =>
        set((state) => ({
          selectedProviders: state.selectedProviders.includes(providerId)
            ? state.selectedProviders.filter((p) => p !== providerId)
            : [...state.selectedProviders, providerId],
        })),

      setSelectedProviders: (providers) => set({ selectedProviders: providers }),

      updateTotalTokens: (tokens) => set({ totalTokens: tokens }),

      clearCanvas: () =>
        set({
          nodes: [
            {
              id: 'prompt-1',
              type: 'prompt',
              position: { x: 400, y: 300 },
              data: { content: '' },
            },
          ],
          edges: [],
        }),
    }),
    {
      name: 'omnillm-canvas',
      partialize: (state) => ({
        nodes: state.nodes,
        edges: state.edges,
      }),
    }
  )
);
