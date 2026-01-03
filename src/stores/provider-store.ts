/**
 * OmniLLM - Provider Store
 *
 * Manages provider authentication state.
 *
 * @see PRD.md F001: Multi-Provider Authentication
 */

import { create } from 'zustand';

interface Provider {
  id: string;
  displayName: string;
  status: 'authenticated' | 'expired' | 'not_configured';
  defaultModel?: string;
  availableModels?: string[];
  contextWindowSize?: number;
}

interface ProviderState {
  providers: Provider[];
  isLoading: boolean;

  // Actions
  setProviders: (providers: Provider[]) => void;
  updateProviderStatus: (id: string, status: Provider['status']) => void;

  // Async actions
  fetchProviders: () => Promise<void>;
  connectProvider: (id: string) => Promise<void>;
  disconnectProvider: (id: string) => Promise<void>;
}

// Default provider list
const defaultProviders: Provider[] = [
  { id: 'openai', displayName: 'ChatGPT', status: 'not_configured' },
  { id: 'anthropic', displayName: 'Claude', status: 'not_configured' },
  { id: 'google', displayName: 'Gemini', status: 'not_configured' },
  { id: 'xai', displayName: 'Grok', status: 'not_configured' },
  { id: 'local', displayName: 'Local', status: 'not_configured' },
];

export const useProviderStore = create<ProviderState>((set) => ({
  providers: defaultProviders,
  isLoading: false,

  setProviders: (providers) => set({ providers }),

  updateProviderStatus: (id, status) =>
    set((state) => ({
      providers: state.providers.map((p) =>
        p.id === id ? { ...p, status } : p
      ),
    })),

  fetchProviders: async () => {
    set({ isLoading: true });
    try {
      // TODO [F001]: Fetch from IPC
      const providers = await window.omnillm?.providers?.list() || defaultProviders;
      set({ providers });
    } catch (error) {
      console.error('Failed to fetch providers:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  connectProvider: async (id: string) => {
    try {
      // TODO [F001]: Initiate auth flow via IPC
      const result = await window.omnillm?.providers?.connect(id);
      if (result?.success) {
        set((state) => ({
          providers: state.providers.map((p) =>
            p.id === id ? { ...p, status: 'authenticated' } : p
          ),
        }));
      }
    } catch (error) {
      console.error('Failed to connect provider:', error);
    }
  },

  disconnectProvider: async (id: string) => {
    try {
      // TODO [F001]: Disconnect via IPC
      await window.omnillm?.providers?.disconnect(id);
      set((state) => ({
        providers: state.providers.map((p) =>
          p.id === id ? { ...p, status: 'not_configured' } : p
        ),
      }));
    } catch (error) {
      console.error('Failed to disconnect provider:', error);
    }
  },
}));
