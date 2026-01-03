/**
 * OmniLLM - Prompt Node Component
 *
 * The central prompt input node on the canvas.
 *
 * @see PRD.md F005: Visual Canvas Prompt Composition
 */

import { memo, useState } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { useCanvasStore } from '../../stores/canvas-store';

interface PromptNodeData {
  content: string;
}

export const PromptNode = memo(({ id, data }: NodeProps<PromptNodeData>) => {
  const [content, setContent] = useState(data.content || '');
  const { updateNode } = useCanvasStore();

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setContent(newContent);
    updateNode(id, { content: newContent });
  };

  // TODO [F005]: Calculate token count
  const tokenCount = Math.ceil(content.length / 4);

  return (
    <div className="bg-prompt text-white rounded-lg shadow-lg min-w-[300px] max-w-[500px]">
      {/* Header */}
      <div className="px-4 py-2 border-b border-blue-400 flex items-center justify-between">
        <span className="text-sm font-medium">Your Prompt</span>
        <span className="text-xs opacity-75">{tokenCount} tokens</span>
      </div>

      {/* Content */}
      <div className="p-4">
        <textarea
          value={content}
          onChange={handleChange}
          placeholder="Type your prompt..."
          className="w-full bg-transparent border-none outline-none resize-none min-h-[100px] text-sm placeholder:text-blue-200"
          rows={4}
        />
      </div>

      {/* Connection handles - can receive connections from all sides */}
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-white border-2 border-prompt"
      />
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-white border-2 border-prompt"
      />
      <Handle
        type="target"
        position={Position.Right}
        className="w-3 h-3 bg-white border-2 border-prompt"
      />
      <Handle
        type="target"
        position={Position.Bottom}
        className="w-3 h-3 bg-white border-2 border-prompt"
      />
    </div>
  );
});

PromptNode.displayName = 'PromptNode';
