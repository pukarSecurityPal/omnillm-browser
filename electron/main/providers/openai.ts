/**
 * OmniLLM - OpenAI/ChatGPT Provider
 *
 * Implements ChatGPT integration via browser session or API.
 *
 * @see PRD.md F001: Multi-Provider Authentication
 */

import { BaseProvider, PromptResult } from './base-provider';

export class OpenAIProvider extends BaseProvider {
  readonly id = 'openai';
  readonly displayName = 'ChatGPT';
  readonly logoPath = 'assets/providers/openai.svg';
  readonly authUrl = 'https://chat.openai.com';
  readonly authType = 'browser_session' as const;
  readonly defaultModel = 'gpt-4o';
  readonly availableModels = ['gpt-4o', 'gpt-4-turbo', 'gpt-4', 'gpt-3.5-turbo'];
  readonly contextWindowSize = 128000;
  readonly supportsStreaming = true;
  readonly injectionMethod = 'dom_injection' as const;

  /**
   * Authenticate with ChatGPT
   *
   * TODO [F001]: Open embedded browser to chat.openai.com
   * - Detect successful login via URL change or cookie presence
   * - Store session in isolated partition
   */
  async authenticate(): Promise<boolean> {
    console.log('TODO [F001]: Implement OpenAI authentication');
    return false;
  }

  /**
   * Disconnect from ChatGPT
   *
   * TODO [F001]: Clear session cookies
   */
  async disconnect(): Promise<void> {
    console.log('TODO [F001]: Implement OpenAI disconnect');
    this.status = 'not_configured';
  }

  /**
   * Validate ChatGPT session
   *
   * TODO [F001]: Check if session is still valid
   */
  async validateSession(): Promise<boolean> {
    console.log('TODO [F001]: Implement OpenAI session validation');
    return false;
  }

  /**
   * Send prompt to ChatGPT
   *
   * TODO [F006]: Implement DOM injection for prompt submission
   * - Inject prompt into textarea
   * - Click send button
   * - Observe DOM for response
   * - Stream response chunks
   */
  async sendPrompt(
    _prompt: string,
    _onChunk?: (chunk: string) => void
  ): Promise<PromptResult> {
    console.log('TODO [F006]: Implement OpenAI prompt submission');
    throw new Error('Not implemented');
  }

  /**
   * Cancel in-progress prompt
   *
   * TODO [F006]: Implement cancellation
   */
  cancelPrompt(): void {
    console.log('TODO [F006]: Implement OpenAI prompt cancellation');
  }
}
