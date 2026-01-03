/**
 * OmniLLM - Instruction Panel Component
 *
 * Displays and manages instructions in the sidebar.
 *
 * @see PRD.md F003: Instructions Management
 */

import { useInstructionStore } from '../../stores/instruction-store';
import { ItemCard } from './ItemCard';
import { SearchFilter } from './SearchFilter';
import { BookOpen } from 'lucide-react';

export function InstructionPanel() {
  const { instructions, searchQuery, setSearchQuery } = useInstructionStore();

  // Filter instructions based on search
  const filteredInstructions = instructions.filter(
    (i) =>
      i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDragStart = (
    e: React.DragEvent,
    instruction: (typeof instructions)[0]
  ) => {
    e.dataTransfer.setData('application/omnillm-node-type', 'instruction');
    e.dataTransfer.setData(
      'application/omnillm-node-data',
      JSON.stringify({
        id: instruction.id,
        title: instruction.title,
        content: instruction.content,
        scope: instruction.scope,
        priority: instruction.priority,
        tokenCount: instruction.tokenCount,
      })
    );
  };

  return (
    <div className="space-y-2">
      <SearchFilter
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Search instructions..."
      />

      {filteredInstructions.length === 0 ? (
        <div className="text-center py-6 text-gray-500 dark:text-gray-400">
          <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">No instructions yet.</p>
          <p className="text-xs">Click + to add one.</p>
        </div>
      ) : (
        <div className="space-y-1">
          {filteredInstructions.map((instruction) => (
            <ItemCard
              key={instruction.id}
              title={instruction.title}
              preview={instruction.content}
              tokenCount={instruction.tokenCount}
              color="green"
              badge={`P:${instruction.priority}`}
              draggable
              onDragStart={(e) => handleDragStart(e, instruction)}
            />
          ))}
        </div>
      )}

      {/* TODO [F003]: Add instruction creation modal */}
    </div>
  );
}
