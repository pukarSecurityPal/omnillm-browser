/**
 * OmniLLM - Context Node Component
 *
 * Represents a context item on the canvas.
 *
 * @see PRD.md F005: Visual Canvas Prompt Composition
 */

import { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { FileText, Edit, Upload, Link, Clipboard } from 'lucide-react';

interface ContextNodeData {
  id: string;
  title: string;
  content: string;
  sourceType: 'manual' | 'file_upload' | 'url_import' | 'clipboard';
  tokenCount: number;
}

const sourceIcons = {
  manual: Edit,
  file_upload: Upload,
  url_import: Link,
  clipboard: Clipboard,
};

export const ContextNode = memo(({ data }: NodeProps<ContextNodeData>) => {
  const SourceIcon = sourceIcons[data.sourceType] || FileText;
  const truncatedContent =
    data.content.length > 100 ? data.content.slice(0, 100) + '...' : data.content;

  return (
    <div className="bg-context text-white rounded-lg shadow-lg min-w-[200px] max-w-[300px]">
      {/* Header */}
      <div className="px-3 py-2 border-b border-orange-400 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4" />
          <span className="text-sm font-medium truncate">{data.title}</span>
        </div>
        <div className="flex items-center gap-1">
          <SourceIcon className="w-3 h-3 opacity-75" />
          <span className="text-xs opacity-75">{data.tokenCount} tk</span>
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
        className="w-3 h-3 bg-white border-2 border-context"
      />
    </div>
  );
});

ContextNode.displayName = 'ContextNode';
