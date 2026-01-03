/**
 * OmniLLM - IPC Types
 *
 * Types for Inter-Process Communication between main and renderer.
 */

import type { UUID, Memory, Instruction, Context, Project, CanvasLayout, User } from './models';
import type { ProviderId, ProviderState, PromptResult, AuthResult } from './providers';

// IPC Channel names
export const IPC_CHANNELS = {
  // Provider channels
  PROVIDERS_LIST: 'providers:list',
  PROVIDERS_CONNECT: 'providers:connect',
  PROVIDERS_DISCONNECT: 'providers:disconnect',
  PROVIDERS_VALIDATE: 'providers:validate',

  // Memory channels
  MEMORIES_LIST: 'memories:list',
  MEMORIES_GET: 'memories:get',
  MEMORIES_CREATE: 'memories:create',
  MEMORIES_UPDATE: 'memories:update',
  MEMORIES_DELETE: 'memories:delete',
  MEMORIES_SEARCH: 'memories:search',

  // Instruction channels
  INSTRUCTIONS_LIST: 'instructions:list',
  INSTRUCTIONS_GET: 'instructions:get',
  INSTRUCTIONS_CREATE: 'instructions:create',
  INSTRUCTIONS_UPDATE: 'instructions:update',
  INSTRUCTIONS_DELETE: 'instructions:delete',

  // Context channels
  CONTEXTS_LIST: 'contexts:list',
  CONTEXTS_GET: 'contexts:get',
  CONTEXTS_CREATE: 'contexts:create',
  CONTEXTS_UPDATE: 'contexts:update',
  CONTEXTS_DELETE: 'contexts:delete',
  CONTEXTS_IMPORT_URL: 'contexts:import-url',
  CONTEXTS_IMPORT_FILE: 'contexts:import-file',

  // Project channels
  PROJECTS_LIST: 'projects:list',
  PROJECTS_GET: 'projects:get',
  PROJECTS_CREATE: 'projects:create',
  PROJECTS_UPDATE: 'projects:update',
  PROJECTS_DELETE: 'projects:delete',

  // Canvas channels
  CANVAS_SAVE: 'canvas:save',
  CANVAS_LOAD: 'canvas:load',
  CANVAS_LIST: 'canvas:list',

  // Prompt execution channels
  PROMPTS_EXECUTE: 'prompts:execute',
  PROMPTS_CANCEL: 'prompts:cancel',
  PROMPTS_STREAM: 'prompts:stream',

  // Subscription channels
  SUBSCRIPTION_STATUS: 'subscription:status',
  SUBSCRIPTION_ACTIVATE: 'subscription:activate',
  SUBSCRIPTION_PORTAL: 'subscription:portal',

  // Data channels
  DATA_EXPORT: 'data:export',
  DATA_IMPORT: 'data:import',
  DATA_CLEAR: 'data:clear',

  // App channels
  APP_VERSION: 'app:version',
  APP_QUIT: 'app:quit',
  APP_MINIMIZE: 'app:minimize',
  APP_MAXIMIZE: 'app:maximize',
} as const;

// Request/Response types for each channel

// Provider requests
export interface ProvidersListResponse {
  providers: ProviderState[];
}

export interface ProviderConnectRequest {
  providerId: ProviderId;
}

export interface ProviderConnectResponse extends AuthResult {}

export interface ProviderDisconnectRequest {
  providerId: ProviderId;
}

export interface ProviderDisconnectResponse {
  success: boolean;
}

// Memory requests
export interface MemoriesListRequest {
  category?: Memory['category'];
  search?: string;
  limit?: number;
  offset?: number;
}

export interface MemoriesListResponse {
  memories: Memory[];
  total: number;
}

export interface MemoryCreateRequest {
  title: string;
  content: string;
  category: Memory['category'];
  tags?: string[];
}

export interface MemoryUpdateRequest {
  id: UUID;
  title?: string;
  content?: string;
  category?: Memory['category'];
  tags?: string[];
}

// Instruction requests
export interface InstructionsListRequest {
  scope?: Instruction['scope'];
  projectId?: UUID;
  isActive?: boolean;
}

export interface InstructionsListResponse {
  instructions: Instruction[];
}

export interface InstructionCreateRequest {
  title: string;
  content: string;
  scope: Instruction['scope'];
  priority?: number;
  projectId?: UUID;
}

export interface InstructionUpdateRequest {
  id: UUID;
  title?: string;
  content?: string;
  scope?: Instruction['scope'];
  priority?: number;
  isActive?: boolean;
}

// Context requests
export interface ContextsListRequest {
  projectId?: UUID;
  sourceType?: Context['sourceType'];
  search?: string;
}

export interface ContextsListResponse {
  contexts: Context[];
}

export interface ContextCreateRequest {
  title: string;
  content: string;
  projectId: UUID;
  sourceType: Context['sourceType'];
  sourceReference?: string;
  tags?: string[];
}

export interface ContextImportUrlRequest {
  url: string;
  projectId: UUID;
}

// Project requests
export interface ProjectsListResponse {
  projects: Project[];
}

export interface ProjectCreateRequest {
  name: string;
  description?: string;
  color?: string;
  icon?: string;
}

export interface ProjectUpdateRequest {
  id: UUID;
  name?: string;
  description?: string;
  color?: string;
  icon?: string;
  defaultModels?: string[];
}

// Canvas requests
export interface CanvasSaveRequest {
  layout: Omit<CanvasLayout, 'id' | 'createdAt' | 'updatedAt'>;
}

export interface CanvasLoadRequest {
  id: UUID;
}

// Prompt execution requests
export interface PromptExecuteRequest {
  prompt: string;
  providers: ProviderId[];
  memoryIds?: UUID[];
  instructionIds?: UUID[];
  contextIds?: UUID[];
  mode: 'parallel' | 'sequential' | 'single';
}

export interface PromptExecuteResponse {
  executionId: UUID;
  responses: Record<ProviderId, PromptResult>;
}

export interface PromptCancelRequest {
  executionId: UUID;
}

// Subscription requests
export interface SubscriptionStatusResponse {
  status: User['subscriptionStatus'];
  daysRemaining?: number;
  expiresAt?: string;
}

// Data requests
export interface DataExportRequest {
  format: 'json' | 'sqlite';
  includeSessions?: boolean;
}

export interface DataExportResponse {
  filePath: string;
  success: boolean;
}

export interface DataImportRequest {
  filePath: string;
  merge?: boolean;
}

export interface DataImportResponse {
  success: boolean;
  itemsImported: number;
  errors?: string[];
}

// Generic IPC response wrapper
export interface IPCResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}
