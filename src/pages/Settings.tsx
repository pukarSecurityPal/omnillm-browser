/**
 * OmniLLM - Settings Page
 *
 * Centralized configuration for app behavior and appearance.
 *
 * @see PRD.md F010: Settings & Preferences
 */

import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function Settings() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
            Settings
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          {/* Settings sections */}
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {/* General */}
            <div className="p-6">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                General
              </h2>
              <p className="text-gray-500 dark:text-gray-400">
                TODO [F010]: Implement general settings (theme, execution mode, injection format)
              </p>
            </div>

            {/* Providers */}
            <div className="p-6">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Providers
              </h2>
              <p className="text-gray-500 dark:text-gray-400">
                TODO [F001]: Implement provider authentication settings
              </p>
            </div>

            {/* Canvas */}
            <div className="p-6">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Canvas
              </h2>
              <p className="text-gray-500 dark:text-gray-400">
                TODO [F010]: Implement canvas settings (zoom, grid snap, animations)
              </p>
            </div>

            {/* Privacy */}
            <div className="p-6">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Privacy
              </h2>
              <p className="text-gray-500 dark:text-gray-400">
                TODO [F010]: Implement privacy settings (local-only mode, data export)
              </p>
            </div>

            {/* Subscription */}
            <div className="p-6">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Subscription
              </h2>
              <p className="text-gray-500 dark:text-gray-400">
                TODO [F011]: Implement subscription management
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
