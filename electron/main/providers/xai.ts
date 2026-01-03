/**
 * OmniLLM - xAI/Grok Provider
 *
 * Implements Grok integration via browser session (X/Twitter OAuth).
 *
 * @see PRD.md F001: Multi-Provider Authentication
 */

import { BaseProvider, PromptResult } from './base-provider';

export class XAIProvider extends BaseProvider {
  readonly id = 'xai';
  readonly displayName = 'Grok';
  readonly logoPath = 'assets/providers/xai.svg';
  readonly authUrl = 'https://grok.x.ai';
  readonly authType = 'oauth' as const;
  readonly defaultModel = 'grok-2';
  readonly availableModels = ['grok-2', 'grok-2-mini'];
  readonly contextWindowSize = 131072;
  readonly supportsStreaming = true;
  readonly injectionMethod = 'dom_injection' as const;

  /**
   * Authenticate with Grok via X/Twitter OAuth
   *
   * TODO [F001]: Open embedded browser for X OAuth
   */
  async authenticate(): Promise<boolean> {
    console.log('TODO [F001]: Implement xAI authentication');
    return false;
  }

  async disconnect(): Promise<void> {
    console.log('TODO [F001]: Implement xAI disconnect');
    this.status = 'not_configured';
  }

  async validateSession(): Promise<boolean> {
    console.log('TODO [F001]: Implement xAI session validation');
    return false;
  }

  async sendPrompt(
    _prompt: string,
    _onChunk?: (chunk: string) => void
  ): Promise<PromptResult> {
    console.log('TODO [F006]: Implement xAI prompt submission');
    throw new Error('Not implemented');
  }

  cancelPrompt(): void {
    console.log('TODO [F006]: Implement xAI prompt cancellation');
  }
}
