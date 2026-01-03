/**
 * OmniLLM - Canvas Types
 *
 * Types for the visual canvas prompt composition system.
 * @see PRD.md F005: Visual Canvas Prompt Composition
 */

import type { Node, Edge } from '@xyflow/react';

// Node types for the canvas
export type CanvasNodeType = 'prompt' | 'memory' | 'instruction' | 'context';

// Custom data for each node type
export interface PromptNodeData {
  type: 'prompt';
  content: string;
  isExpanded: boolean;
}

export interface MemoryNodeData {
  type: 'memory';
  memoryId: string;
  title: string;
  content: string;
  category: string;
  tokenCount: number;
  isExpanded: boolean;
}

export interface InstructionNodeData {
  type: 'instruction';
  instructionId: string;
  title: string;
  content: string;
  scope: string;
  priority: number;
  tokenCount: number;
  isExpanded: boolean;
}

export interface ContextNodeData {
  type: 'context';
  contextId: string;
  title: string;
  content: string;
  sourceType: string;
  tokenCount: number;
  isExpanded: boolean;
}

export type CanvasNodeData =
  | PromptNodeData
  | MemoryNodeData
  | InstructionNodeData
  | ContextNodeData;

// Typed canvas nodes
export type CanvasNode = Node<CanvasNodeData>;
export type PromptNode = Node<PromptNodeData>;
export type MemoryNode = Node<MemoryNodeData>;
export type InstructionNode = Node<InstructionNodeData>;
export type ContextNode = Node<ContextNodeData>;

// Edge data for injection configuration
export interface CanvasEdgeData {
  injectionOrder: number;
  injectionFormat: 'raw' | 'xml_wrapped' | 'markdown_section';
}

export type CanvasEdge = Edge<CanvasEdgeData>;

// Canvas viewport state
export interface CanvasViewport {
  x: number;
  y: number;
  zoom: number;
}

// Drag and drop types
export interface DragItem {
  type: CanvasNodeType;
  id?: string;
  data?: Record<string, unknown>;
}

// Canvas layout preset
export interface LayoutPreset {
  id: string;
  name: string;
  description?: string;
  nodes: CanvasNode[];
  edges: CanvasEdge[];
  viewport: CanvasViewport;
}
