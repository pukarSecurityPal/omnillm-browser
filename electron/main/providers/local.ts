/**
 * OmniLLM - Local Provider (Ollama/LM Studio)
 *
 * Implements local model integration via API.
 *
 * @see PRD.md F001: Multi-Provider Authentication
 */

import { BaseProvider, PromptResult } from './base-provider';

export class LocalProvider extends BaseProvider {
  readonly id = 'local';
  readonly displayName = 'Local Models';
  readonly logoPath = 'assets/providers/local.svg';
  readonly authUrl = 'http://localhost:11434';
  readonly authType = 'api_key' as const;
  readonly defaultModel = 'llama2';
  readonly availableModels = ['llama2', 'mistral', 'codellama', 'phi'];
  readonly contextWindowSize = 4096; // Varies by model
  readonly supportsStreaming = true;
  readonly injectionMethod = 'api_call' as const;

  private baseUrl: string = 'http://localhost:11434';

  /**
   * Configure local model endpoint
   */
  setEndpoint(url: string): void {
    this.baseUrl = url;
  }

  /**
   * Authenticate with local provider
   *
   * TODO [F001]: Verify connection to local endpoint
   */
  async authenticate(): Promise<boolean> {
    console.log('TODO [F001]: Implement local provider authentication');
    try {
      // Try to connect to Ollama API
      const response = await fetch(`${this.baseUrl}/api/tags`);
      if (response.ok) {
        this.status = 'authenticated';
        return true;
      }
    } catch {
      console.log('Local provider not available');
    }
    return false;
  }

  async disconnect(): Promise<void> {
    this.status = 'not_configured';
  }

  async validateSession(): Promise<boolean> {
    return this.authenticate();
  }

  /**
   * Send prompt to local model via API
   *
   * TODO [F006]: Implement Ollama API call
   */
  async sendPrompt(
    _prompt: string,
    _onChunk?: (chunk: string) => void
  ): Promise<PromptResult> {
    console.log('TODO [F006]: Implement local prompt submission');
    throw new Error('Not implemented');
  }

  cancelPrompt(): void {
    console.log('TODO [F006]: Implement local prompt cancellation');
  }
}
