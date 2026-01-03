/**
 * OmniLLM - Provider Types
 *
 * Types for LLM provider management and authentication.
 * @see PRD.md F001: Multi-Provider Authentication
 */

// Provider identifiers
export type ProviderId = 'openai' | 'anthropic' | 'google' | 'xai' | 'local';

// Authentication types
export type AuthType = 'browser_session' | 'api_key' | 'oauth';

// Authentication status
export type AuthStatus = 'authenticated' | 'expired' | 'not_configured';

// Injection method for prompts
export type InjectionMethod = 'dom_injection' | 'api_call';

// Provider configuration
export interface ProviderConfig {
  id: ProviderId;
  displayName: string;
  logoPath: string;
  authType: AuthType;
  defaultModel: string;
  availableModels: string[];
  contextWindowSize: number;
  supportsStreaming: boolean;
  injectionMethod: InjectionMethod;
  baseUrl?: string;
  sessionPartition?: string;
}

// Provider runtime state
export interface ProviderState {
  id: ProviderId;
  displayName: string;
  status: AuthStatus;
  defaultModel?: string;
  availableModels?: string[];
  contextWindowSize?: number;
  lastValidated?: string;
  error?: string;
}

// Provider authentication result
export interface AuthResult {
  success: boolean;
  providerId: ProviderId;
  error?: string;
  expiresAt?: string;
}

// Provider session info
export interface ProviderSession {
  providerId: ProviderId;
  isValid: boolean;
  cookies?: string[];
  localStorage?: Record<string, string>;
  sessionStorage?: Record<string, string>;
}

// Model information
export interface ModelInfo {
  id: string;
  displayName: string;
  contextWindow: number;
  maxOutputTokens: number;
  supportsVision?: boolean;
  supportsStreaming?: boolean;
  costPer1kInputTokens?: number;
  costPer1kOutputTokens?: number;
}

// Prompt execution request
export interface PromptRequest {
  prompt: string;
  model?: string;
  maxTokens?: number;
  temperature?: number;
  stream?: boolean;
}

// Streaming chunk
export interface StreamChunk {
  content: string;
  done: boolean;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

// Prompt execution result
export interface PromptResult {
  content: string;
  model: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  timeToFirstTokenMs: number;
  totalTimeMs: number;
  finishReason?: 'stop' | 'length' | 'error';
  error?: string;
}

// Provider comparison result
export interface ComparisonResult {
  providers: Record<ProviderId, PromptResult>;
  fastest: ProviderId;
  cheapest: ProviderId;
  longestResponse: ProviderId;
}
