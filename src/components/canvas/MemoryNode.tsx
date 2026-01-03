/**
 * OmniLLM - Memory Node Component
 *
 * Represents a memory item on the canvas.
 *
 * @see PRD.md F005: Visual Canvas Prompt Composition
 */

import { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Brain } from 'lucide-react';

interface MemoryNodeData {
  id: string;
  title: string;
  content: string;
  tokenCount: number;
}

export const MemoryNode = memo(({ data }: NodeProps<MemoryNodeData>) => {
  const truncatedContent =
    data.content.length > 100 ? data.content.slice(0, 100) + '...' : data.content;

  return (
    <div className="bg-memory text-white rounded-lg shadow-lg min-w-[200px] max-w-[300px]">
      {/* Header */}
      <div className="px-3 py-2 border-b border-purple-400 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="w-4 h-4" />
          <span className="text-sm font-medium truncate">{data.title}</span>
        </div>
        <span className="text-xs opacity-75">{data.tokenCount} tk</span>
      </div>

      {/* Content Preview */}
      <div className="p-3">
        <p className="text-xs opacity-90 line-clamp-3">{truncatedContent}</p>
      </div>

      {/* Connection handle - can connect to prompt */}
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-white border-2 border-memory"
      />
    </div>
  );
});

MemoryNode.displayName = 'MemoryNode';
