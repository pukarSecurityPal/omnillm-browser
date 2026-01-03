/**
 * OmniLLM - Preload Script
 *
 * Exposes a secure API to the renderer process via contextBridge.
 * This script runs in a privileged context and mediates between
 * the renderer and main processes.
 *
 * SECURITY: Never expose full Node.js APIs. Only expose specific
 * IPC methods needed by the renderer.
 *
 * @see PRD.md Section 6: Technical Architecture
 */

import { contextBridge, ipcRenderer } from 'electron';

/**
 * Type definitions for the exposed API
 */
export interface OmniLLMAPI {
  // Provider operations
  providers: {
    list: () => Promise<ProviderInfo[]>;
    connect: (providerId: string) => Promise<{ success: boolean; error?: string }>;
    disconnect: (providerId: string) => Promise<{ success: boolean }>;
    getStatus: (providerId: string) => Promise<{ status: string }>;
    onStatusChange: (callback: (data: { providerId: string; status: string }) => void) => void;
  };

  // Memory operations
  memories: {
    list: () => Promise<Memory[]>;
    create: (memory: Omit<Memory, 'id' | 'createdAt' | 'updatedAt'>) => Promise<{ success: boolean; id?: string }>;
    update: (id: string, updates: Partial<Memory>) => Promise<{ success: boolean }>;
    delete: (id: string) => Promise<{ success: boolean }>;
  };

  // Instruction operations
  instructions: {
    list: () => Promise<Instruction[]>;
    create: (instruction: Omit<Instruction, 'id' | 'createdAt' | 'updatedAt'>) => Promise<{ success: boolean; id?: string }>;
    update: (id: string, updates: Partial<Instruction>) => Promise<{ success: boolean }>;
    delete: (id: string) => Promise<{ success: boolean }>;
  };

  // Context operations
  contexts: {
    list: (projectId: string) => Promise<Context[]>;
    create: (context: Omit<Context, 'id' | 'createdAt' | 'updatedAt'>) => Promise<{ success: boolean; id?: string }>;
    update: (id: string, updates: Partial<Context>) => Promise<{ success: boolean }>;
    delete: (id: string) => Promise<{ success: boolean }>;
  };

  // Project operations
  projects: {
    list: () => Promise<Project[]>;
    create: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => Promise<{ success: boolean; id?: string }>;
    update: (id: string, updates: Partial<Project>) => Promise<{ success: boolean }>;
    delete: (id: string) => Promise<{ success: boolean }>;
  };

  // Prompt execution
  prompts: {
    execute: (params: ExecuteParams) => Promise<{ executionId: string }>;
    cancel: (executionId: string) => Promise<{ success: boolean }>;
    onChunk: (callback: (data: ChunkData) => void) => void;
    onComplete: (callback: (data: CompleteData) => void) => void;
    onError: (callback: (data: ErrorData) => void) => void;
  };

  // Subscription
  subscription: {
    getStatus: () => Promise<SubscriptionStatus>;
    checkout: (plan: 'monthly' | 'annual') => Promise<{ checkoutUrl: string }>;
    onStatusChange: (callback: (status: SubscriptionStatus) => void) => void;
  };

  // Data operations
  data: {
    export: (format: 'json' | 'markdown', types: string[]) => Promise<{ filePath: string }>;
    import: (filePath: string) => Promise<{ success: boolean; imported: number; errors: string[] }>;
    clear: () => Promise<{ success: boolean }>;
  };

  // App info
  app: {
    getVersion: () => string;
    getPlatform: () => string;
  };
}

// Type definitions (matching PRD data models)
interface ProviderInfo {
  id: string;
  displayName: string;
  status: string;
}

interface Memory {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  tokenCount: number;
  createdAt: string;
  updatedAt: string;
}

interface Instruction {
  id: string;
  title: string;
  content: string;
  scope: string;
  priority: number;
  projectId?: string;
  isActive: boolean;
  tokenCount: number;
  createdAt: string;
  updatedAt: string;
}

interface Context {
  id: string;
  title: string;
  content: string;
  projectId: string;
  sourceType: string;
  sourceReference?: string;
  tags: string[];
  tokenCount: number;
  createdAt: string;
  updatedAt: string;
}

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

interface ExecuteParams {
  providers: string[];
  prompt: string;
  mode: 'parallel' | 'sequential' | 'single';
}

interface ChunkData {
  executionId: string;
  providerId: string;
  chunk: string;
  done: boolean;
}

interface CompleteData {
  executionId: string;
  providerId: string;
  response: {
    content: string;
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
    timeToFirstTokenMs: number;
    totalTimeMs: number;
    model: string;
  };
}

interface ErrorData {
  executionId: string;
  providerId: string;
  error: {
    code: string;
    message: string;
    retryable: boolean;
    retryAfterMs?: number;
  };
}

interface SubscriptionStatus {
  status: 'trial' | 'active' | 'cancelled' | 'expired' | 'grace_period';
  daysRemaining?: number;
  trialStartedAt?: string;
  expiresAt?: string;
}

// Expose the API to the renderer
const api: OmniLLMAPI = {
  providers: {
    list: () => ipcRenderer.invoke('provider:list'),
    connect: (providerId) => ipcRenderer.invoke('provider:connect', { providerId }),
    disconnect: (providerId) => ipcRenderer.invoke('provider:disconnect', { providerId }),
    getStatus: (providerId) => ipcRenderer.invoke('provider:status', { providerId }),
    onStatusChange: (callback) => {
      ipcRenderer.on('provider:status-changed', (_event, data) => callback(data));
    },
  },

  memories: {
    list: () => ipcRenderer.invoke('memory:list'),
    create: (memory) => ipcRenderer.invoke('memory:create', memory),
    update: (id, updates) => ipcRenderer.invoke('memory:update', { id, updates }),
    delete: (id) => ipcRenderer.invoke('memory:delete', { id }),
  },

  instructions: {
    list: () => ipcRenderer.invoke('instruction:list'),
    create: (instruction) => ipcRenderer.invoke('instruction:create', instruction),
    update: (id, updates) => ipcRenderer.invoke('instruction:update', { id, updates }),
    delete: (id) => ipcRenderer.invoke('instruction:delete', { id }),
  },

  contexts: {
    list: (projectId) => ipcRenderer.invoke('context:list', { projectId }),
    create: (context) => ipcRenderer.invoke('context:create', context),
    update: (id, updates) => ipcRenderer.invoke('context:update', { id, updates }),
    delete: (id) => ipcRenderer.invoke('context:delete', { id }),
  },

  projects: {
    list: () => ipcRenderer.invoke('project:list'),
    create: (project) => ipcRenderer.invoke('project:create', project),
    update: (id, updates) => ipcRenderer.invoke('project:update', { id, updates }),
    delete: (id) => ipcRenderer.invoke('project:delete', { id }),
  },

  prompts: {
    execute: (params) => ipcRenderer.invoke('prompt:execute', params),
    cancel: (executionId) => ipcRenderer.invoke('prompt:cancel', { executionId }),
    onChunk: (callback) => {
      ipcRenderer.on('prompt:chunk', (_event, data) => callback(data));
    },
    onComplete: (callback) => {
      ipcRenderer.on('prompt:complete', (_event, data) => callback(data));
    },
    onError: (callback) => {
      ipcRenderer.on('prompt:error', (_event, data) => callback(data));
    },
  },

  subscription: {
    getStatus: () => ipcRenderer.invoke('subscription:status'),
    checkout: (plan) => ipcRenderer.invoke('subscription:checkout', { plan }),
    onStatusChange: (callback) => {
      ipcRenderer.on('subscription:validate', (_event, data) => callback(data));
    },
  },

  data: {
    export: (format, types) => ipcRenderer.invoke('data:export', { format, types }),
    import: (filePath) => ipcRenderer.invoke('data:import', { filePath }),
    clear: () => ipcRenderer.invoke('data:clear', { confirm: true }),
  },

  app: {
    getVersion: () => process.env.npm_package_version || '0.1.0',
    getPlatform: () => process.platform,
  },
};

// Expose in main world
contextBridge.exposeInMainWorld('omnillm', api);

// Type declaration for renderer
declare global {
  interface Window {
    omnillm: OmniLLMAPI;
  }
}
