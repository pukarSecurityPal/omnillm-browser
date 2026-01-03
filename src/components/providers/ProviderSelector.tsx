/**
 * OmniLLM - Provider Selector Component
 *
 * Model/provider selection in the bottom toolbar.
 *
 * @see PRD.md F006: Multi-Model Execution
 */

import { useProviderStore } from '../../stores/provider-store';
import { useCanvasStore } from '../../stores/canvas-store';
import { Tooltip } from '../ui/Tooltip';
import { Bot, Sparkles, Brain, Zap, Server } from 'lucide-react';
import { clsx } from 'clsx';

const providerIcons: Record<string, React.ReactNode> = {
  openai: <Bot className="w-5 h-5" />,
  anthropic: <Sparkles className="w-5 h-5" />,
  google: <Brain className="w-5 h-5" />,
  xai: <Zap className="w-5 h-5" />,
  local: <Server className="w-5 h-5" />,
};

const providerColors: Record<string, string> = {
  openai: 'bg-green-500',
  anthropic: 'bg-purple-500',
  google: 'bg-blue-500',
  xai: 'bg-gray-900',
  local: 'bg-orange-500',
};

export function ProviderSelector() {
  const { providers } = useProviderStore();
  const { selectedProviders, toggleProvider } = useCanvasStore();

  return (
    <div className="flex items-center gap-2">
      {providers.map((provider) => {
        const isSelected = selectedProviders.includes(provider.id);
        const isConnected = provider.status === 'authenticated';

        return (
          <Tooltip
            key={provider.id}
            content={
              isConnected
                ? `${provider.displayName} - Click to ${isSelected ? 'deselect' : 'select'}`
                : `${provider.displayName} - Not connected`
            }
          >
            <button
              onClick={() => isConnected && toggleProvider(provider.id)}
              disabled={!isConnected}
              className={clsx(
                'w-10 h-10 rounded-lg flex items-center justify-center transition-all',
                isConnected
                  ? isSelected
                    ? `${providerColors[provider.id]} text-white ring-2 ring-offset-2 ring-blue-500`
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed opacity-50'
              )}
            >
              {providerIcons[provider.id]}
            </button>
          </Tooltip>
        );
      })}
    </div>
  );
}
