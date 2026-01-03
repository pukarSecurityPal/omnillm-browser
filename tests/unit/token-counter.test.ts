/**
 * OmniLLM - Token Counter Tests
 */

import { describe, it, expect } from 'vitest';
import {
  countTokens,
  countTokensMultiple,
  fitsInBudget,
  remainingTokens,
  budgetPercentage,
  formatTokenCount,
  truncateToTokenLimit,
  splitIntoChunks,
} from '../../src/lib/token-counter';

describe('Token Counter', () => {
  describe('countTokens', () => {
    it('returns 0 for empty string', () => {
      expect(countTokens('')).toBe(0);
    });

    it('estimates tokens from character count', () => {
      // ~4 chars per token
      expect(countTokens('test')).toBe(1);
      expect(countTokens('12345678')).toBe(2);
      expect(countTokens('This is a longer text with more characters')).toBeGreaterThan(5);
    });
  });

  describe('countTokensMultiple', () => {
    it('sums tokens from multiple texts', () => {
      const texts = ['Hello', 'World', 'Test'];
      expect(countTokensMultiple(texts)).toBeGreaterThan(0);
    });

    it('returns 0 for empty array', () => {
      expect(countTokensMultiple([])).toBe(0);
    });
  });

  describe('fitsInBudget', () => {
    it('returns true when text fits in budget', () => {
      expect(fitsInBudget('test', 100)).toBe(true);
    });

    it('returns false when text exceeds budget', () => {
      const longText = 'a'.repeat(500);
      expect(fitsInBudget(longText, 10)).toBe(false);
    });
  });

  describe('remainingTokens', () => {
    it('calculates remaining tokens', () => {
      expect(remainingTokens(50, 100)).toBe(50);
    });

    it('returns 0 when over budget', () => {
      expect(remainingTokens(150, 100)).toBe(0);
    });
  });

  describe('budgetPercentage', () => {
    it('calculates percentage correctly', () => {
      expect(budgetPercentage(50, 100)).toBe(50);
      expect(budgetPercentage(75, 100)).toBe(75);
    });

    it('caps at 100%', () => {
      expect(budgetPercentage(150, 100)).toBe(100);
    });

    it('handles zero budget', () => {
      expect(budgetPercentage(50, 0)).toBe(100);
    });
  });

  describe('formatTokenCount', () => {
    it('formats small numbers as-is', () => {
      expect(formatTokenCount(500)).toBe('500');
    });

    it('formats thousands with K suffix', () => {
      expect(formatTokenCount(1500)).toBe('1.5K');
      expect(formatTokenCount(15000)).toBe('15K');
    });
  });

  describe('truncateToTokenLimit', () => {
    it('returns text unchanged if under limit', () => {
      expect(truncateToTokenLimit('test', 100)).toBe('test');
    });

    it('truncates text that exceeds limit', () => {
      const longText = 'a'.repeat(500);
      const truncated = truncateToTokenLimit(longText, 10);
      expect(truncated.length).toBeLessThan(longText.length);
      expect(truncated.endsWith('...')).toBe(true);
    });
  });

  describe('splitIntoChunks', () => {
    it('splits long text into chunks', () => {
      const longText = 'This is a long text. '.repeat(50);
      const chunks = splitIntoChunks(longText, 50);
      expect(chunks.length).toBeGreaterThan(1);
    });

    it('returns single chunk for short text', () => {
      const chunks = splitIntoChunks('Short text', 1000);
      expect(chunks.length).toBe(1);
    });
  });
});
