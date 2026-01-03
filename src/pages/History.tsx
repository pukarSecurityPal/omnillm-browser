/**
 * OmniLLM - History Page
 *
 * Displays conversation history grouped by project and date.
 *
 * @see PRD.md F008: Conversation History & Continuity
 */

import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Calendar } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function History() {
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
            Conversation History
          </h1>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search conversations..."
            className="pl-10"
          />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          {/* Empty state */}
          <div className="p-12 text-center">
            <Calendar className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No conversations yet
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Your prompt history will appear here after you execute your first prompt.
            </p>
            <Button onClick={() => navigate('/')}>
              Start a conversation
            </Button>
          </div>

          {/* TODO [F008]: Implement conversation history list */}
          {/*
            - Group by date (Today, Yesterday, This Week, etc.)
            - Show prompt preview, models used, timestamp
            - Click to view full conversation
            - Export to Markdown/JSON
            - Fork and continue options
          */}
        </div>
      </div>
    </div>
  );
}
