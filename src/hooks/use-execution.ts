/**
 * OmniLLM - Execution Hook
 *
 * Hook for managing prompt execution.
 * @see PRD.md F006: Multi-Model Execution
 */

import { useCallback } from 'react';
import { useExecutionStore } from '../stores/execution-store';
import { useCanvasStore } from '../stores/canvas-store';
import { useUIStore } from '../stores/ui-store';

/**
 * Hook to manage prompt execution
 */
export function useExecution() {
  const {
    isExecuting,
    executionId,
    responses,
    errors,
    execute,
    cancel,
    clearResponses,
  } = useExecutionStore();

  const { selectedProviders, nodes, edges } = useCanvasStore();
  const { setResponsePanelOpen } = useUIStore();

  // Execute with current canvas state
  const executePrompt = useCallback(async () => {
    if (isExecuting) return;
    if (selectedProviders.length === 0) {
      console.warn('No providers selected');
      return;
    }

    // Open response panel
    setResponsePanelOpen(true);

    // Clear previous responses
    clearResponses();

    // Execute
    await execute();
  }, [isExecuting, selectedProviders, execute, clearResponses, setResponsePanelOpen]);

  // Cancel execution
  const cancelExecution = useCallback(() => {
    cancel();
  }, [cancel]);

  // Get response for a specific provider
  const getResponse = useCallback(
    (providerId: string) => responses[providerId],
    [responses]
  );

  // Get error for a specific provider
  const getError = useCallback(
    (providerId: string) => errors[providerId],
    [errors]
  );

  // Check if we have any responses
  const hasResponses = Object.keys(responses).length > 0;

  // Check if we have any errors
  const hasErrors = Object.keys(errors).length > 0;

  // Get total tokens used across all responses
  const totalTokensUsed = Object.values(responses).reduce(
    (sum, r) => sum + r.totalTokens,
    0
  );

  return {
    isExecuting,
    executionId,
    responses,
    errors,
    hasResponses,
    hasErrors,
    totalTokensUsed,
    executePrompt,
    cancelExecution,
    getResponse,
    getError,
    clearResponses,
  };
}
