/**
 * OmniLLM - Base Provider Class
 *
 * Abstract base class for all LLM providers. Defines the interface
 * that all provider implementations must follow.
 *
 * @see PRD.md F001: Multi-Provider Authentication
 * @see PRD.md Section 6: Browser Engine Details
 */

export type AuthMethod = 'browser_session' | 'api_key' | 'oauth';
export type ProviderStatus = 'authenticated' | 'expired' | 'not_configured';
export type InjectionMethod = 'dom_injection' | 'api_call';

export interface ProviderConfig {
  id: string;
  displayName: string;
  logoPath: string;
  authUrl: string;
  authType: AuthMethod;
  defaultModel: string;
  availableModels: string[];
  contextWindowSize: number;
  supportsStreaming: boolean;
  injectionMethod: InjectionMethod;
}

export interface PromptResult {
  content: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  timeToFirstTokenMs: number;
  totalTimeMs: number;
  model: string;
}

/**
 * Abstract base class for LLM providers
 *
 * Each provider implementation handles:
 * - Authentication (browser session or API key)
 * - Prompt submission
 * - Response capture
 * - Session management
 */
export abstract class BaseProvider {
  abstract readonly id: string;
  abstract readonly displayName: string;
  abstract readonly logoPath: string;
  abstract readonly authUrl: string;
  abstract readonly authType: AuthMethod;
  abstract readonly defaultModel: string;
  abstract readonly availableModels: string[];
  abstract readonly contextWindowSize: number;
  abstract readonly supportsStreaming: boolean;
  abstract readonly injectionMethod: InjectionMethod;

  protected status: ProviderStatus = 'not_configured';
  protected currentModel: string;

  constructor() {
    this.currentModel = this.defaultModel;
  }

  /**
   * Returns the current authentication status
   */
  getStatus(): ProviderStatus {
    return this.status;
  }

  /**
   * Gets the session partition name for this provider
   */
  getSessionPartition(): string {
    return `persist:provider-${this.id}`;
  }

  /**
   * Initiates the authentication flow
   *
   * TODO [F001]: Implement browser-based authentication
   */
  abstract authenticate(): Promise<boolean>;

  /**
   * Clears the authentication session
   *
   * TODO [F001]: Clear session cookies and stored credentials
   */
  abstract disconnect(): Promise<void>;

  /**
   * Validates if the current session is still valid
   *
   * TODO [F001]: Check session validity
   */
  abstract validateSession(): Promise<boolean>;

  /**
   * Sends a prompt to the provider
   *
   * TODO [F006]: Implement prompt submission
   *
   * @param prompt - The assembled prompt to send
   * @param onChunk - Callback for streaming responses
   */
  abstract sendPrompt(
    prompt: string,
    onChunk?: (chunk: string) => void
  ): Promise<PromptResult>;

  /**
   * Cancels an in-progress prompt
   *
   * TODO [F006]: Implement cancellation
   */
  abstract cancelPrompt(): void;

  /**
   * Gets the provider configuration
   */
  getConfig(): ProviderConfig {
    return {
      id: this.id,
      displayName: this.displayName,
      logoPath: this.logoPath,
      authUrl: this.authUrl,
      authType: this.authType,
      defaultModel: this.defaultModel,
      availableModels: this.availableModels,
      contextWindowSize: this.contextWindowSize,
      supportsStreaming: this.supportsStreaming,
      injectionMethod: this.injectionMethod,
    };
  }

  /**
   * Sets the active model for this provider
   */
  setModel(model: string): void {
    if (this.availableModels.includes(model)) {
      this.currentModel = model;
    }
  }

  /**
   * Gets the currently selected model
   */
  getModel(): string {
    return this.currentModel;
  }
}
