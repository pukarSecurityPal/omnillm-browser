/**
 * OmniLLM - Execution Store
 *
 * Manages prompt execution state.
 *
 * @see PRD.md F006: Multi-Model Execution
 */

import { create } from 'zustand';

interface Response {
  content: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  timeToFirstTokenMs: number;
  totalTimeMs: number;
  model: string;
}

interface ExecutionState {
  isExecuting: boolean;
  executionId: string | null;
  responses: Record<string, Response>;
  errors: Record<string, string>;

  // Actions
  setExecuting: (executing: boolean) => void;
  setExecutionId: (id: string | null) => void;
  addResponse: (providerId: string, response: Response) => void;
  addError: (providerId: string, error: string) => void;
  clearResponses: () => void;

  // Execution actions
  execute: () => Promise<void>;
  cancel: () => void;
}

export const useExecutionStore = create<ExecutionState>((set, get) => ({
  isExecuting: false,
  executionId: null,
  responses: {},
  errors: {},

  setExecuting: (executing) => set({ isExecuting: executing }),
  setExecutionId: (id) => set({ executionId: id }),

  addResponse: (providerId, response) =>
    set((state) => ({
      responses: { ...state.responses, [providerId]: response },
    })),

  addError: (providerId, error) =>
    set((state) => ({
      errors: { ...state.errors, [providerId]: error },
    })),

  clearResponses: () => set({ responses: {}, errors: {} }),

  execute: async () => {
    // TODO [F006]: Implement prompt execution
    set({ isExecuting: true, responses: {}, errors: {} });

    try {
      // Get assembled prompt and selected providers from canvas store
      // const { selectedProviders } = useCanvasStore.getState();
      // const result = await window.omnillm?.prompts?.execute({ ... });
      // set({ executionId: result.executionId });

      console.log('TODO [F006]: Execute prompt');

      // Simulate execution for demo
      await new Promise((resolve) => setTimeout(resolve, 2000));

      set({
        responses: {
          demo: {
            content: 'This is a placeholder response. Implement F006 to get real responses from LLM providers.',
            promptTokens: 100,
            completionTokens: 50,
            totalTokens: 150,
            timeToFirstTokenMs: 500,
            totalTimeMs: 2000,
            model: 'demo',
          },
        },
      });
    } catch (error) {
      console.error('Execution failed:', error);
    } finally {
      set({ isExecuting: false });
    }
  },

  cancel: () => {
    const { executionId } = get();
    if (executionId) {
      // TODO [F006]: Cancel via IPC
      // window.omnillm?.prompts?.cancel(executionId);
      console.log('TODO [F006]: Cancel execution');
    }
    set({ isExecuting: false, executionId: null });
  },
}));
