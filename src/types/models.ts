/**
 * OmniLLM - Data Model Types
 *
 * TypeScript types matching PRD.md Section 7: Data Models
 */

// Branded type for UUIDs
export type UUID = string & { readonly _brand: unique symbol };

// Memory
export interface Memory {
  id: UUID;
  title: string;
  content: string;
  category: 'personal' | 'professional' | 'preferences' | 'facts' | 'other';
  tags: string[];
  tokenCount: number;
  deletedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// Instruction
export interface Instruction {
  id: UUID;
  title: string;
  content: string;
  scope: 'global' | 'project' | 'prompt';
  priority: number; // 1-10
  projectId?: UUID;
  isActive: boolean;
  tokenCount: number;
  createdAt: string;
  updatedAt: string;
}

// Context
export interface Context {
  id: UUID;
  title: string;
  content: string;
  projectId: UUID;
  sourceType: 'manual' | 'file_upload' | 'url_import' | 'clipboard';
  sourceReference?: string;
  tags: string[];
  tokenCount: number;
  createdAt: string;
  updatedAt: string;
}

// Project
export interface Project {
  id: UUID;
  name: string;
  description?: string;
  color: string;
  icon: string;
  defaultModels: string[];
  defaultCanvasLayoutId?: UUID;
  isDeletable: boolean;
  createdAt: string;
  updatedAt: string;
}

// Canvas Layout
export interface CanvasLayout {
  id: UUID;
  name: string;
  projectId?: UUID;
  nodes: NodeData[];
  edges: EdgeData[];
  zoom: number;
  panX: number;
  panY: number;
  createdAt: string;
  updatedAt: string;
}

// Provider
export interface Provider {
  id: string;
  displayName: string;
  logoPath: string;
  authType: 'browser_session' | 'api_key' | 'oauth';
  authStatus: 'authenticated' | 'expired' | 'not_configured';
  sessionDataPath?: string;
  defaultModel: string;
  availableModels: string[];
  contextWindowSize: number;
  supportsStreaming: boolean;
  injectionMethod: 'dom_injection' | 'api_call';
}

// Prompt Execution
export interface PromptExecution {
  id: UUID;
  projectId?: UUID;
  rawPrompt: string;
  assembledPrompt: string;
  connectedMemoryIds: UUID[];
  connectedInstructionIds: UUID[];
  connectedContextIds: UUID[];
  targetProviders: string[];
  executionMode: 'parallel' | 'sequential' | 'single';
  responses: Record<string, ExecutionResponse>;
  totalTokensUsed: number;
  executionStartedAt: string;
  executionCompletedAt?: string;
}

export interface ExecutionResponse {
  content: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  timeToFirstTokenMs: number;
  totalTimeMs: number;
  model: string;
}

// User (for subscription tracking)
export interface User {
  id: UUID;
  email?: string;
  displayName?: string;
  subscriptionStatus: 'trial' | 'active' | 'cancelled' | 'expired' | 'grace_period';
  trialStartedAt: string;
  trialEndsAt: string;
  gracePeriodEndsAt: string;
  subscriptionStartedAt?: string;
  subscriptionExpiresAt?: string;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  planType?: 'monthly' | 'annual';
  promptsSentCount: number;
  createdAt: string;
  updatedAt: string;
}

// Helper types
export interface NodeData {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: Record<string, unknown>;
}

export interface EdgeData {
  id: string;
  source: string;
  target: string;
  data?: {
    injectionOrder: number;
    injectionFormat?: 'raw' | 'xml_wrapped' | 'markdown_section';
  };
}
