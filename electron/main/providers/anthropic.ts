/**
 * OmniLLM - Anthropic/Claude Provider
 *
 * Implements Claude integration via browser session or API.
 *
 * @see PRD.md F001: Multi-Provider Authentication
 */

import { BaseProvider, PromptResult } from './base-provider';

export class AnthropicProvider extends BaseProvider {
  readonly id = 'anthropic';
  readonly displayName = 'Claude';
  readonly logoPath = 'assets/providers/anthropic.svg';
  readonly authUrl = 'https://claude.ai';
  readonly authType = 'browser_session' as const;
  readonly defaultModel = 'claude-3-5-sonnet';
  readonly availableModels = ['claude-3-5-sonnet', 'claude-3-opus', 'claude-3-haiku'];
  readonly contextWindowSize = 200000;
  readonly supportsStreaming = true;
  readonly injectionMethod = 'dom_injection' as const;

  /**
   * Authenticate with Claude
   *
   * TODO [F001]: Open embedded browser to claude.ai
   */
  async authenticate(): Promise<boolean> {
    console.log('TODO [F001]: Implement Anthropic authentication');
    return false;
  }

  /**
   * Disconnect from Claude
   *
   * TODO [F001]: Clear session cookies
   */
  async disconnect(): Promise<void> {
    console.log('TODO [F001]: Implement Anthropic disconnect');
    this.status = 'not_configured';
  }

  /**
   * Validate Claude session
   *
   * TODO [F001]: Check if session is still valid
   */
  async validateSession(): Promise<boolean> {
    console.log('TODO [F001]: Implement Anthropic session validation');
    return false;
  }

  /**
   * Send prompt to Claude
   *
   * TODO [F006]: Implement DOM injection for prompt submission
   */
  async sendPrompt(
    _prompt: string,
    _onChunk?: (chunk: string) => void
  ): Promise<PromptResult> {
    console.log('TODO [F006]: Implement Anthropic prompt submission');
    throw new Error('Not implemented');
  }

  /**
   * Cancel in-progress prompt
   *
   * TODO [F006]: Implement cancellation
   */
  cancelPrompt(): void {
    console.log('TODO [F006]: Implement Anthropic prompt cancellation');
  }
}
