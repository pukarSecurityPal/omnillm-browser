/**
 * OmniLLM - Google/Gemini Provider
 *
 * Implements Gemini integration via browser session (Google OAuth).
 *
 * @see PRD.md F001: Multi-Provider Authentication
 */

import { BaseProvider, PromptResult } from './base-provider';

export class GoogleProvider extends BaseProvider {
  readonly id = 'google';
  readonly displayName = 'Gemini';
  readonly logoPath = 'assets/providers/google.svg';
  readonly authUrl = 'https://gemini.google.com';
  readonly authType = 'oauth' as const;
  readonly defaultModel = 'gemini-pro';
  readonly availableModels = ['gemini-pro', 'gemini-pro-vision', 'gemini-ultra'];
  readonly contextWindowSize = 1000000;
  readonly supportsStreaming = true;
  readonly injectionMethod = 'dom_injection' as const;

  /**
   * Authenticate with Gemini via Google OAuth
   *
   * TODO [F001]: Open embedded browser for Google OAuth
   */
  async authenticate(): Promise<boolean> {
    console.log('TODO [F001]: Implement Google authentication');
    return false;
  }

  async disconnect(): Promise<void> {
    console.log('TODO [F001]: Implement Google disconnect');
    this.status = 'not_configured';
  }

  async validateSession(): Promise<boolean> {
    console.log('TODO [F001]: Implement Google session validation');
    return false;
  }

  async sendPrompt(
    _prompt: string,
    _onChunk?: (chunk: string) => void
  ): Promise<PromptResult> {
    console.log('TODO [F006]: Implement Google prompt submission');
    throw new Error('Not implemented');
  }

  cancelPrompt(): void {
    console.log('TODO [F006]: Implement Google prompt cancellation');
  }
}
