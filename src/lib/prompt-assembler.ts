/**
 * OmniLLM - Prompt Assembler
 *
 * Assembles prompts from canvas nodes in topological order.
 * @see PRD.md F005: Visual Canvas Prompt Composition
 */

import type { CanvasNode, CanvasEdge, CanvasEdgeData } from '../types/canvas';
import { countTokens } from './token-counter';

export interface AssembledPrompt {
  content: string;
  totalTokens: number;
  nodeContributions: Array<{
    nodeId: string;
    nodeType: string;
    content: string;
    tokens: number;
    order: number;
  }>;
}

interface NodeWithContent {
  id: string;
  type: string;
  content: string;
  tokens: number;
}

/**
 * Assemble prompt from canvas nodes
 * Follows edges in injection order to build final prompt
 *
 * TODO [F005]: Implement proper topological sorting
 */
export function assemblePrompt(
  nodes: CanvasNode[],
  edges: CanvasEdge[]
): AssembledPrompt {
  // Find the prompt node (target of the assembly)
  const promptNode = nodes.find((n) => n.data.type === 'prompt');
  if (!promptNode) {
    return {
      content: '',
      totalTokens: 0,
      nodeContributions: [],
    };
  }

  // Get all nodes connected to the prompt node
  const connectedEdges = edges
    .filter((e) => e.target === promptNode.id)
    .sort((a, b) => {
      const orderA = (a.data as CanvasEdgeData)?.injectionOrder ?? 0;
      const orderB = (b.data as CanvasEdgeData)?.injectionOrder ?? 0;
      return orderA - orderB;
    });

  // Get content from each connected node
  const contributions: AssembledPrompt['nodeContributions'] = [];
  const contentParts: string[] = [];

  connectedEdges.forEach((edge, index) => {
    const sourceNode = nodes.find((n) => n.id === edge.source);
    if (!sourceNode) return;

    const nodeContent = getNodeContent(sourceNode);
    const format = (edge.data as CanvasEdgeData)?.injectionFormat ?? 'raw';
    const wrappedContent = wrapContent(nodeContent, sourceNode.data.type, format);

    contributions.push({
      nodeId: sourceNode.id,
      nodeType: sourceNode.data.type,
      content: wrappedContent,
      tokens: countTokens(wrappedContent),
      order: index,
    });

    contentParts.push(wrappedContent);
  });

  // Add the prompt content itself
  const promptContent = getNodeContent(promptNode);
  contributions.push({
    nodeId: promptNode.id,
    nodeType: 'prompt',
    content: promptContent,
    tokens: countTokens(promptContent),
    order: contributions.length,
  });
  contentParts.push(promptContent);

  const assembledContent = contentParts.join('\n\n');

  return {
    content: assembledContent,
    totalTokens: countTokens(assembledContent),
    nodeContributions: contributions,
  };
}

/**
 * Extract content from a canvas node
 */
function getNodeContent(node: CanvasNode): string {
  const data = node.data;
  if ('content' in data && typeof data.content === 'string') {
    return data.content;
  }
  return '';
}

/**
 * Wrap content according to injection format
 */
function wrapContent(
  content: string,
  nodeType: string,
  format: 'raw' | 'xml_wrapped' | 'markdown_section'
): string {
  switch (format) {
    case 'xml_wrapped':
      return `<${nodeType}>\n${content}\n</${nodeType}>`;
    case 'markdown_section':
      const title = nodeType.charAt(0).toUpperCase() + nodeType.slice(1);
      return `## ${title}\n\n${content}`;
    case 'raw':
    default:
      return content;
  }
}

/**
 * Preview assembled prompt without full assembly
 */
export function previewAssembly(
  nodes: CanvasNode[],
  edges: CanvasEdge[]
): string {
  const assembled = assemblePrompt(nodes, edges);
  if (assembled.content.length > 500) {
    return assembled.content.slice(0, 500) + '...';
  }
  return assembled.content;
}

/**
 * Validate that prompt assembly is possible
 */
export function validateAssembly(
  nodes: CanvasNode[],
  edges: CanvasEdge[]
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Check for prompt node
  const promptNodes = nodes.filter((n) => n.data.type === 'prompt');
  if (promptNodes.length === 0) {
    errors.push('No prompt node found. Add a prompt node to the canvas.');
  }
  if (promptNodes.length > 1) {
    errors.push('Multiple prompt nodes found. Only one prompt node is allowed.');
  }

  // Check for cycles
  if (hasCycle(nodes, edges)) {
    errors.push('Cycle detected in node connections. Remove circular connections.');
  }

  // Check for disconnected nodes with content
  const connectedNodeIds = new Set(edges.flatMap((e) => [e.source, e.target]));
  const disconnectedNodes = nodes.filter(
    (n) => n.data.type !== 'prompt' && !connectedNodeIds.has(n.id)
  );
  if (disconnectedNodes.length > 0) {
    errors.push(
      `${disconnectedNodes.length} node(s) are not connected and will not be included.`
    );
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Check for cycles in the graph
 */
function hasCycle(nodes: CanvasNode[], edges: CanvasEdge[]): boolean {
  const visited = new Set<string>();
  const recursionStack = new Set<string>();

  const adjacencyList = new Map<string, string[]>();
  edges.forEach((edge) => {
    const existing = adjacencyList.get(edge.source) || [];
    existing.push(edge.target);
    adjacencyList.set(edge.source, existing);
  });

  function dfs(nodeId: string): boolean {
    visited.add(nodeId);
    recursionStack.add(nodeId);

    const neighbors = adjacencyList.get(nodeId) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) return true;
      } else if (recursionStack.has(neighbor)) {
        return true;
      }
    }

    recursionStack.delete(nodeId);
    return false;
  }

  for (const node of nodes) {
    if (!visited.has(node.id)) {
      if (dfs(node.id)) return true;
    }
  }

  return false;
}
