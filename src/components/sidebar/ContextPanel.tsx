/**
 * OmniLLM - Context Panel Component
 *
 * Displays and manages contexts in the sidebar.
 *
 * @see PRD.md F004: Context Management
 */

import { useContextStore } from '../../stores/context-store';
import { ItemCard } from './ItemCard';
import { SearchFilter } from './SearchFilter';
import { FileText } from 'lucide-react';

export function ContextPanel() {
  const { contexts, searchQuery, setSearchQuery } = useContextStore();

  // Filter contexts based on search
  const filteredContexts = contexts.filter(
    (c) =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDragStart = (
    e: React.DragEvent,
    context: (typeof contexts)[0]
  ) => {
    e.dataTransfer.setData('application/omnillm-node-type', 'context');
    e.dataTransfer.setData(
      'application/omnillm-node-data',
      JSON.stringify({
        id: context.id,
        title: context.title,
        content: context.content,
        sourceType: context.sourceType,
        tokenCount: context.tokenCount,
      })
    );
  };

  return (
    <div className="space-y-2">
      <SearchFilter
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Search contexts..."
      />

      {filteredContexts.length === 0 ? (
        <div className="text-center py-6 text-gray-500 dark:text-gray-400">
          <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">No contexts yet.</p>
          <p className="text-xs">Click + to add one.</p>
        </div>
      ) : (
        <div className="space-y-1">
          {filteredContexts.map((context) => (
            <ItemCard
              key={context.id}
              title={context.title}
              preview={context.content}
              tokenCount={context.tokenCount}
              color="orange"
              draggable
              onDragStart={(e) => handleDragStart(e, context)}
            />
          ))}
        </div>
      )}

      {/* TODO [F004]: Add context creation modal with file upload */}
    </div>
  );
}
