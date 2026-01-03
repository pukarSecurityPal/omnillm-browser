/**
 * OmniLLM - Main Canvas Component
 *
 * The visual prompt composition canvas using xyflow (React Flow).
 *
 * @see PRD.md F005: Visual Canvas Prompt Composition
 */

import { useCallback } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Node,
  Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { PromptNode } from './PromptNode';
import { MemoryNode } from './MemoryNode';
import { InstructionNode } from './InstructionNode';
import { ContextNode } from './ContextNode';
import { ConnectionEdge } from './ConnectionEdge';

// Custom node types
const nodeTypes = {
  prompt: PromptNode,
  memory: MemoryNode,
  instruction: InstructionNode,
  context: ContextNode,
};

// Custom edge types
const edgeTypes = {
  connection: ConnectionEdge,
};

// Initial nodes - prompt node in center
const initialNodes: Node[] = [
  {
    id: 'prompt-1',
    type: 'prompt',
    position: { x: 400, y: 300 },
    data: { content: '' },
  },
];

const initialEdges: Edge[] = [];

export function Canvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Handle new connections
  const onConnect = useCallback(
    (params: Connection) => {
      // TODO [F005]: Validate connection (source can't be prompt, target must be prompt)
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            type: 'connection',
            data: { injectionOrder: edges.length + 1 },
          },
          eds
        )
      );
    },
    [edges.length, setEdges]
  );

  // Handle drop from sidebar
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/omnillm-node-type');
      const dataStr = event.dataTransfer.getData('application/omnillm-node-data');

      if (!type || !dataStr) return;

      const data = JSON.parse(dataStr);

      // TODO [F005]: Calculate position relative to canvas
      const position = { x: event.clientX - 100, y: event.clientY - 50 };

      const newNode: Node = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data,
      };

      setNodes((nds) => [...nds, newNode]);
    },
    [setNodes]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div className="w-full h-full bg-gray-50 dark:bg-gray-900">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        snapToGrid
        snapGrid={[15, 15]}
        defaultEdgeOptions={{
          type: 'connection',
        }}
      >
        <Background color="#94a3b8" gap={15} size={1} />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            switch (node.type) {
              case 'prompt':
                return '#3B82F6';
              case 'memory':
                return '#8B5CF6';
              case 'instruction':
                return '#10B981';
              case 'context':
                return '#F59E0B';
              default:
                return '#94a3b8';
            }
          }}
        />
      </ReactFlow>
    </div>
  );
}
