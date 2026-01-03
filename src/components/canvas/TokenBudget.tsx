/**
 * OmniLLM - Token Budget Component
 *
 * Displays token usage with color-coded progress bar.
 *
 * @see PRD.md F005: Token Budget Visualization
 */

import { useMemo } from 'react';
import { useCanvasStore } from '../../stores/canvas-store';

interface TokenBudgetProps {
  currentTokens: number;
}

// Default to GPT-4 context window
const DEFAULT_LIMIT = 128000;

export function TokenBudget({ currentTokens }: TokenBudgetProps) {
  const { selectedProviders } = useCanvasStore();

  // TODO [F005]: Get actual token limit based on selected providers
  const tokenLimit = DEFAULT_LIMIT;

  const percentage = useMemo(() => {
    return Math.min((currentTokens / tokenLimit) * 100, 100);
  }, [currentTokens, tokenLimit]);

  const colorClass = useMemo(() => {
    if (percentage < 50) return 'bg-budget-safe';
    if (percentage < 80) return 'bg-budget-warning';
    return 'bg-budget-danger';
  }, [percentage]);

  const textColorClass = useMemo(() => {
    if (percentage < 50) return 'text-green-600 dark:text-green-400';
    if (percentage < 80) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  }, [percentage]);

  return (
    <div className="flex items-center gap-3">
      {/* Progress bar */}
      <div className="w-48 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className={`h-full ${colorClass} transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Token count */}
      <span className={`text-sm font-medium ${textColorClass}`}>
        {currentTokens.toLocaleString()} / {tokenLimit.toLocaleString()} tokens
      </span>
    </div>
  );
}
