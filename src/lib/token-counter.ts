/**
 * OmniLLM - Token Counter
 *
 * Utility for counting tokens in text.
 * @see PRD.md F004: Token Budgeting
 */

import { CHARS_PER_TOKEN, CONTEXT_WINDOWS } from '../constants/tokens';

/**
 * Estimate token count from text
 * Uses character-based estimation (approximately 4 chars per token)
 *
 * TODO [F004]: Implement proper tokenization using tiktoken or similar
 */
export function countTokens(text: string): number {
  if (!text) return 0;
  // Simple estimation: ~4 characters per token
  return Math.ceil(text.length / CHARS_PER_TOKEN);
}

/**
 * Estimate token count for multiple texts
 */
export function countTokensMultiple(texts: string[]): number {
  return texts.reduce((total, text) => total + countTokens(text), 0);
}

/**
 * Check if text fits within token budget
 */
export function fitsInBudget(text: string, budget: number): boolean {
  return countTokens(text) <= budget;
}

/**
 * Calculate remaining tokens in budget
 */
export function remainingTokens(used: number, budget: number): number {
  return Math.max(0, budget - used);
}

/**
 * Calculate percentage of budget used
 */
export function budgetPercentage(used: number, budget: number): number {
  if (budget === 0) return 100;
  return Math.min(100, (used / budget) * 100);
}

/**
 * Get context window size for a model
 */
export function getContextWindow(model: string): number {
  return CONTEXT_WINDOWS[model as keyof typeof CONTEXT_WINDOWS] || 4096;
}

/**
 * Format token count for display
 */
export function formatTokenCount(count: number): string {
  if (count < 1000) return count.toString();
  if (count < 10000) return `${(count / 1000).toFixed(1)}K`;
  return `${Math.round(count / 1000)}K`;
}

/**
 * Get token budget status color
 */
export function getTokenBudgetColor(percentage: number): string {
  if (percentage < 80) return 'text-green-500';
  if (percentage < 95) return 'text-amber-500';
  return 'text-red-500';
}

/**
 * Truncate text to fit within token limit
 */
export function truncateToTokenLimit(text: string, maxTokens: number): string {
  const currentTokens = countTokens(text);
  if (currentTokens <= maxTokens) return text;

  // Estimate character limit
  const charLimit = maxTokens * CHARS_PER_TOKEN;
  return text.slice(0, charLimit - 3) + '...';
}

/**
 * Split text into chunks that fit within token limit
 */
export function splitIntoChunks(text: string, maxTokensPerChunk: number): string[] {
  const chunks: string[] = [];
  const charLimit = maxTokensPerChunk * CHARS_PER_TOKEN;

  // Split by paragraphs first
  const paragraphs = text.split(/\n\n+/);
  let currentChunk = '';

  for (const paragraph of paragraphs) {
    if (currentChunk.length + paragraph.length + 2 <= charLimit) {
      currentChunk += (currentChunk ? '\n\n' : '') + paragraph;
    } else {
      if (currentChunk) chunks.push(currentChunk);
      // If single paragraph is too large, split by sentences
      if (paragraph.length > charLimit) {
        const sentences = paragraph.split(/(?<=[.!?])\s+/);
        currentChunk = '';
        for (const sentence of sentences) {
          if (currentChunk.length + sentence.length + 1 <= charLimit) {
            currentChunk += (currentChunk ? ' ' : '') + sentence;
          } else {
            if (currentChunk) chunks.push(currentChunk);
            currentChunk = sentence;
          }
        }
      } else {
        currentChunk = paragraph;
      }
    }
  }

  if (currentChunk) chunks.push(currentChunk);
  return chunks;
}
