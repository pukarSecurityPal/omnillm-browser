/**
 * OmniLLM - Provider Constants
 *
 * Configuration constants for LLM providers.
 * @see PRD.md F001: Multi-Provider Authentication
 */

import type { ProviderConfig } from '../types/providers';

export const PROVIDER_CONFIGS: Record<string, ProviderConfig> = {
  openai: {
    id: 'openai',
    displayName: 'ChatGPT',
    logoPath: '/icons/openai.svg',
    authType: 'browser_session',
    defaultModel: 'gpt-4',
    availableModels: ['gpt-4', 'gpt-4-turbo', 'gpt-3.5-turbo'],
    contextWindowSize: 128000,
    supportsStreaming: true,
    injectionMethod: 'dom_injection',
    baseUrl: 'https://chat.openai.com',
    sessionPartition: 'persist:provider-openai',
  },
  anthropic: {
    id: 'anthropic',
    displayName: 'Claude',
    logoPath: '/icons/anthropic.svg',
    authType: 'browser_session',
    defaultModel: 'claude-3-opus',
    availableModels: ['claude-3-opus', 'claude-3-sonnet', 'claude-3-haiku'],
    contextWindowSize: 200000,
    supportsStreaming: true,
    injectionMethod: 'dom_injection',
    baseUrl: 'https://claude.ai',
    sessionPartition: 'persist:provider-anthropic',
  },
  google: {
    id: 'google',
    displayName: 'Gemini',
    logoPath: '/icons/google.svg',
    authType: 'browser_session',
    defaultModel: 'gemini-pro',
    availableModels: ['gemini-pro', 'gemini-pro-vision', 'gemini-ultra'],
    contextWindowSize: 32000,
    supportsStreaming: true,
    injectionMethod: 'dom_injection',
    baseUrl: 'https://gemini.google.com',
    sessionPartition: 'persist:provider-google',
  },
  xai: {
    id: 'xai',
    displayName: 'Grok',
    logoPath: '/icons/xai.svg',
    authType: 'browser_session',
    defaultModel: 'grok-1',
    availableModels: ['grok-1', 'grok-2'],
    contextWindowSize: 8000,
    supportsStreaming: true,
    injectionMethod: 'dom_injection',
    baseUrl: 'https://grok.x.ai',
    sessionPartition: 'persist:provider-xai',
  },
  local: {
    id: 'local',
    displayName: 'Local LLM',
    logoPath: '/icons/local.svg',
    authType: 'api_key',
    defaultModel: 'llama-2-70b',
    availableModels: ['llama-2-70b', 'llama-2-13b', 'mistral-7b', 'custom'],
    contextWindowSize: 4096,
    supportsStreaming: true,
    injectionMethod: 'api_call',
    baseUrl: 'http://localhost:11434',
  },
};

export const PROVIDER_IDS = Object.keys(PROVIDER_CONFIGS) as Array<keyof typeof PROVIDER_CONFIGS>;

export const DEFAULT_PROVIDER = 'anthropic';

// Provider status colors for UI
export const PROVIDER_STATUS_COLORS = {
  authenticated: '#22c55e', // green-500
  expired: '#f59e0b', // amber-500
  not_configured: '#6b7280', // gray-500
} as const;

// Provider icons (emoji fallback)
export const PROVIDER_ICONS = {
  openai: '🤖',
  anthropic: '🧠',
  google: '✨',
  xai: '🚀',
  local: '💻',
} as const;
