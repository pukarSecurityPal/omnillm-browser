/**
 * OmniLLM - Instruction Node Component
 *
 * Represents an instruction item on the canvas.
 *
 * @see PRD.md F005: Visual Canvas Prompt Composition
 */

import { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { BookOpen, Globe, Folder, Pin } from 'lucide-react';

interface InstructionNodeData {
  id: string;
  title: string;
  content: string;
  scope: 'global' | 'project' | 'prompt';
  priority: number;
  tokenCount: number;
}

const scopeIcons = {
  global: Globe,
  project: Folder,
  prompt: Pin,
};

export const InstructionNode = memo(({ data }: NodeProps<InstructionNodeData>) => {
  const ScopeIcon = scopeIcons[data.scope] || Globe;
  const truncatedContent =
    data.content.length > 100 ? data.content.slice(0, 100) + '...' : data.content;

  return (
    <div className="bg-instruction text-white rounded-lg shadow-lg min-w-[200px] max-w-[300px]">
      {/* Header */}
      <div className="px-3 py-2 border-b border-green-400 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4" />
          <span className="text-sm font-medium truncate">{data.title}</span>
        </div>
        <div className="flex items-center gap-1">
          <ScopeIcon className="w-3 h-3 opacity-75" />
          <span className="text-xs opacity-75">P:{data.priority}</span>
        </div>
      </div>

      {/* Content Preview */}
      <div className="p-3">
        <p className="text-xs opacity-90 line-clamp-3">{truncatedContent}</p>
      </div>

      {/* Connection handle */}
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-white border-2 border-instruction"
      />
    </div>
  );
});

InstructionNode.displayName = 'InstructionNode';
