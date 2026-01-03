/**
 * OmniLLM - Memory Panel Component
 *
 * Displays and manages memories in the sidebar.
 *
 * @see PRD.md F002: Memory Management
 */

import { useMemoryStore } from '../../stores/memory-store';
import { ItemCard } from './ItemCard';
import { SearchFilter } from './SearchFilter';
import { Brain } from 'lucide-react';

export function MemoryPanel() {
  const { memories, searchQuery, setSearchQuery } = useMemoryStore();

  // Filter memories based on search
  const filteredMemories = memories.filter(
    (m) =>
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDragStart = (
    e: React.DragEvent,
    memory: (typeof memories)[0]
  ) => {
    e.dataTransfer.setData('application/omnillm-node-type', 'memory');
    e.dataTransfer.setData(
      'application/omnillm-node-data',
      JSON.stringify({
        id: memory.id,
        title: memory.title,
        content: memory.content,
        tokenCount: memory.tokenCount,
      })
    );
  };

  return (
    <div className="space-y-2">
      <SearchFilter
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Search memories..."
      />

      {filteredMemories.length === 0 ? (
        <div className="text-center py-6 text-gray-500 dark:text-gray-400">
          <Brain className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">No memories yet.</p>
          <p className="text-xs">Click + to add one.</p>
        </div>
      ) : (
        <div className="space-y-1">
          {filteredMemories.map((memory) => (
            <ItemCard
              key={memory.id}
              title={memory.title}
              preview={memory.content}
              tokenCount={memory.tokenCount}
              color="purple"
              draggable
              onDragStart={(e) => handleDragStart(e, memory)}
            />
          ))}
        </div>
      )}

      {/* TODO [F002]: Add memory creation modal */}
    </div>
  );
}
