/**
 * OmniLLM - Token Constants
 *
 * Token counting and budget configuration.
 * @see PRD.md F004: Token Budgeting
 */

// Default token budget
export const DEFAULT_TOKEN_BUDGET = 8000;

// Token budget presets
export const TOKEN_BUDGET_PRESETS = {
  small: 2000,
  medium: 4000,
  large: 8000,
  xlarge: 16000,
  max: 128000,
} as const;

// Approximate characters per token (for quick estimates)
export const CHARS_PER_TOKEN = 4;

// Token cost estimates (per 1K tokens, in USD)
export const TOKEN_COSTS = {
  openai: {
    'gpt-4': { input: 0.03, output: 0.06 },
    'gpt-4-turbo': { input: 0.01, output: 0.03 },
    'gpt-3.5-turbo': { input: 0.0005, output: 0.0015 },
  },
  anthropic: {
    'claude-3-opus': { input: 0.015, output: 0.075 },
    'claude-3-sonnet': { input: 0.003, output: 0.015 },
    'claude-3-haiku': { input: 0.00025, output: 0.00125 },
  },
  google: {
    'gemini-pro': { input: 0.00025, output: 0.0005 },
    'gemini-pro-vision': { input: 0.00025, output: 0.0005 },
    'gemini-ultra': { input: 0.0025, output: 0.0075 },
  },
  xai: {
    'grok-1': { input: 0.01, output: 0.02 },
    'grok-2': { input: 0.02, output: 0.04 },
  },
  local: {
    'llama-2-70b': { input: 0, output: 0 },
    'llama-2-13b': { input: 0, output: 0 },
    'mistral-7b': { input: 0, output: 0 },
    custom: { input: 0, output: 0 },
  },
} as const;

// Context window sizes per model
export const CONTEXT_WINDOWS = {
  // OpenAI
  'gpt-4': 8192,
  'gpt-4-turbo': 128000,
  'gpt-3.5-turbo': 16385,

  // Anthropic
  'claude-3-opus': 200000,
  'claude-3-sonnet': 200000,
  'claude-3-haiku': 200000,

  // Google
  'gemini-pro': 32000,
  'gemini-pro-vision': 16000,
  'gemini-ultra': 32000,

  // xAI
  'grok-1': 8192,
  'grok-2': 32000,

  // Local
  'llama-2-70b': 4096,
  'llama-2-13b': 4096,
  'mistral-7b': 8192,
} as const;

// Token warning thresholds (percentage of budget)
export const TOKEN_WARNING_THRESHOLD = 0.8; // 80%
export const TOKEN_DANGER_THRESHOLD = 0.95; // 95%

// Injection format overhead (approximate tokens added by wrapping)
export const INJECTION_OVERHEAD = {
  raw: 0,
  xml_wrapped: 20,
  markdown_section: 10,
} as const;
