/**
 * OmniLLM - Token Budget Hook
 *
 * Hook for managing and tracking token budget.
 * @see PRD.md F004: Token Budgeting
 */

import { useMemo } from 'react';
import { useCanvasStore } from '../stores/canvas-store';
import {
  countTokens,
  budgetPercentage,
  formatTokenCount,
  getTokenBudgetColor,
} from '../lib/token-counter';
import { DEFAULT_TOKEN_BUDGET } from '../constants/tokens';

interface TokenBudgetResult {
  /** Total tokens used */
  usedTokens: number;
  /** Token budget limit */
  budget: number;
  /** Remaining tokens */
  remaining: number;
  /** Percentage of budget used */
  percentage: number;
  /** Formatted used tokens string */
  usedFormatted: string;
  /** Formatted budget string */
  budgetFormatted: string;
  /** Color class based on usage */
  colorClass: string;
  /** Whether budget is exceeded */
  isOverBudget: boolean;
  /** Whether budget is near limit (>80%) */
  isNearLimit: boolean;
}

/**
 * Hook to track token budget usage
 */
export function useTokenBudget(budget: number = DEFAULT_TOKEN_BUDGET): TokenBudgetResult {
  const { totalTokens } = useCanvasStore();

  return useMemo(() => {
    const usedTokens = totalTokens;
    const remaining = Math.max(0, budget - usedTokens);
    const percentage = budgetPercentage(usedTokens, budget);
    const colorClass = getTokenBudgetColor(percentage);
    const isOverBudget = usedTokens > budget;
    const isNearLimit = percentage >= 80;

    return {
      usedTokens,
      budget,
      remaining,
      percentage,
      usedFormatted: formatTokenCount(usedTokens),
      budgetFormatted: formatTokenCount(budget),
      colorClass,
      isOverBudget,
      isNearLimit,
    };
  }, [totalTokens, budget]);
}

/**
 * Hook to calculate tokens for a piece of content
 */
export function useTokenCount(content: string): number {
  return useMemo(() => countTokens(content), [content]);
}
