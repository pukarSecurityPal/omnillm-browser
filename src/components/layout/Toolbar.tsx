/**
 * OmniLLM - Bottom Toolbar Component
 *
 * Bottom toolbar with:
 * - Provider/model selection
 * - Token budget indicator
 * - Execute button
 *
 * @see PRD.md F006: Multi-Model Execution
 */

import { Play, Square } from 'lucide-react';
import { Button } from '../ui/Button';
import { ProviderSelector } from '../providers/ProviderSelector';
import { TokenBudget } from '../canvas/TokenBudget';
import { useExecutionStore } from '../../stores/execution-store';
import { useCanvasStore } from '../../stores/canvas-store';

export function Toolbar() {
  const { isExecuting, execute, cancel } = useExecutionStore();
  const { totalTokens, selectedProviders } = useCanvasStore();

  const handleExecute = () => {
    if (isExecuting) {
      cancel();
    } else {
      execute();
    }
  };

  const canExecute = selectedProviders.length > 0;

  return (
    <div className="h-14 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-4 flex items-center justify-between">
      {/* Left: Provider Selection */}
      <ProviderSelector />

      {/* Center: Token Budget */}
      <TokenBudget currentTokens={totalTokens} />

      {/* Right: Execute Button */}
      <Button
        onClick={handleExecute}
        disabled={!canExecute && !isExecuting}
        variant={isExecuting ? 'destructive' : 'primary'}
        className="flex items-center gap-2"
      >
        {isExecuting ? (
          <>
            <Square className="w-4 h-4" />
            Cancel
          </>
        ) : (
          <>
            <Play className="w-4 h-4" />
            Execute
          </>
        )}
      </Button>
    </div>
  );
}
