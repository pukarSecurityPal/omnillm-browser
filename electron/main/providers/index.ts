/**
 * OmniLLM - Provider Registry
 *
 * Central registry for all LLM providers. Manages provider instances
 * and provides a unified interface for provider operations.
 *
 * @see PRD.md F001: Multi-Provider Authentication
 * @see PRD.md Section 6: Browser Engine Details
 */

import { BaseProvider } from './base-provider';
import { OpenAIProvider } from './openai';
import { AnthropicProvider } from './anthropic';
import { GoogleProvider } from './google';
import { XAIProvider } from './xai';
import { LocalProvider } from './local';

/**
 * Provider Registry - singleton for managing all providers
 */
class ProviderRegistry {
  private providers: Map<string, BaseProvider> = new Map();

  constructor() {
    // Register all providers
    this.register(new OpenAIProvider());
    this.register(new AnthropicProvider());
    this.register(new GoogleProvider());
    this.register(new XAIProvider());
    this.register(new LocalProvider());
  }

  /**
   * Registers a provider in the registry
   */
  register(provider: BaseProvider): void {
    this.providers.set(provider.id, provider);
  }

  /**
   * Gets a provider by ID
   */
  get(providerId: string): BaseProvider | undefined {
    return this.providers.get(providerId);
  }

  /**
   * Gets all registered providers
   */
  getAll(): BaseProvider[] {
    return Array.from(this.providers.values());
  }

  /**
   * Gets provider IDs
   */
  getIds(): string[] {
    return Array.from(this.providers.keys());
  }
}

// Export singleton instance
export const providerRegistry = new ProviderRegistry();

// Re-export types
export { BaseProvider } from './base-provider';
export type { ProviderConfig, ProviderStatus, AuthMethod } from './base-provider';
