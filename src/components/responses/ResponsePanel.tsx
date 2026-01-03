/**
 * OmniLLM - Response Panel Component
 *
 * Displays model responses with tabbed or side-by-side view.
 *
 * @see PRD.md F006: Multi-Model Execution
 */

import { useState } from 'react';
import { X, Copy, Save, RefreshCw, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { useUIStore } from '../../stores/ui-store';
import { useExecutionStore } from '../../stores/execution-store';

export function ResponsePanel() {
  const { setResponsePanelOpen } = useUIStore();
  const { responses, isExecuting } = useExecutionStore();
  const [activeTab, setActiveTab] = useState<string | null>(null);

  const responseList = Object.entries(responses);

  // Set active tab to first response if not set
  if (responseList.length > 0 && !activeTab) {
    setActiveTab(responseList[0][0]);
  }

  const activeResponse = activeTab ? responses[activeTab] : null;

  return (
    <aside className="w-96 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 flex flex-col">
      {/* Header */}
      <div className="h-12 px-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
        <span className="text-sm font-medium text-gray-900 dark:text-white">
          Responses
        </span>
        <Button variant="ghost" size="sm" onClick={() => setResponsePanelOpen(false)}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Tabs */}
      {responseList.length > 0 && (
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          {responseList.map(([providerId, _response]) => (
            <button
              key={providerId}
              onClick={() => setActiveTab(providerId)}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === providerId
                  ? 'text-blue-500 border-b-2 border-blue-500'
                  : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              {providerId}
            </button>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {isExecuting ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
              <p className="mt-4 text-sm text-gray-500">Generating response...</p>
            </div>
          </div>
        ) : activeResponse ? (
          <div className="prose prose-sm dark:prose-invert max-w-none">
            {/* TODO [F006]: Render markdown properly */}
            <p>{activeResponse.content}</p>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <ChevronRight className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Execute a prompt to see responses here.</p>
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      {activeResponse && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex gap-2">
          <Button variant="secondary" size="sm" className="flex-1">
            <Copy className="w-4 h-4 mr-1" />
            Copy
          </Button>
          <Button variant="secondary" size="sm" className="flex-1">
            <Save className="w-4 h-4 mr-1" />
            Save
          </Button>
          <Button variant="secondary" size="sm" className="flex-1">
            <RefreshCw className="w-4 h-4 mr-1" />
            Retry
          </Button>
        </div>
      )}
    </aside>
  );
}
