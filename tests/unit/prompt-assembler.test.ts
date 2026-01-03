/**
 * OmniLLM - Prompt Assembler Tests
 */

import { describe, it, expect } from 'vitest';
import {
  assemblePrompt,
  previewAssembly,
  validateAssembly,
} from '../../src/lib/prompt-assembler';
import type { CanvasNode, CanvasEdge } from '../../src/types/canvas';

describe('Prompt Assembler', () => {
  const createPromptNode = (id: string, content: string): CanvasNode => ({
    id,
    type: 'prompt',
    position: { x: 0, y: 0 },
    data: { type: 'prompt', content, isExpanded: true },
  });

  const createMemoryNode = (id: string, content: string): CanvasNode => ({
    id,
    type: 'memory',
    position: { x: 0, y: 0 },
    data: {
      type: 'memory',
      memoryId: id,
      title: 'Test Memory',
      content,
      category: 'personal',
      tokenCount: 10,
      isExpanded: true,
    },
  });

  const createEdge = (source: string, target: string, order: number): CanvasEdge => ({
    id: `${source}-${target}`,
    source,
    target,
    data: { injectionOrder: order, injectionFormat: 'raw' },
  });

  describe('assemblePrompt', () => {
    it('returns empty result when no prompt node exists', () => {
      const nodes: CanvasNode[] = [];
      const edges: CanvasEdge[] = [];
      const result = assemblePrompt(nodes, edges);
      expect(result.content).toBe('');
      expect(result.totalTokens).toBe(0);
    });

    it('returns prompt content when no nodes are connected', () => {
      const nodes = [createPromptNode('prompt-1', 'What is the meaning of life?')];
      const edges: CanvasEdge[] = [];
      const result = assemblePrompt(nodes, edges);
      expect(result.content).toBe('What is the meaning of life?');
      expect(result.nodeContributions.length).toBe(1);
    });

    it('assembles connected nodes in order', () => {
      const nodes = [
        createPromptNode('prompt-1', 'Answer the question.'),
        createMemoryNode('memory-1', 'I am a helpful assistant.'),
        createMemoryNode('memory-2', 'I speak English.'),
      ];
      const edges = [
        createEdge('memory-1', 'prompt-1', 0),
        createEdge('memory-2', 'prompt-1', 1),
      ];
      const result = assemblePrompt(nodes, edges);
      expect(result.content).toContain('I am a helpful assistant.');
      expect(result.content).toContain('I speak English.');
      expect(result.content).toContain('Answer the question.');
      expect(result.nodeContributions.length).toBe(3);
    });
  });

  describe('previewAssembly', () => {
    it('truncates long previews', () => {
      const longContent = 'a'.repeat(600);
      const nodes = [createPromptNode('prompt-1', longContent)];
      const preview = previewAssembly(nodes, []);
      expect(preview.length).toBeLessThanOrEqual(503);
      expect(preview.endsWith('...')).toBe(true);
    });
  });

  describe('validateAssembly', () => {
    it('fails validation when no prompt node exists', () => {
      const result = validateAssembly([], []);
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('No prompt node found. Add a prompt node to the canvas.');
    });

    it('fails validation when multiple prompt nodes exist', () => {
      const nodes = [
        createPromptNode('prompt-1', 'First prompt'),
        createPromptNode('prompt-2', 'Second prompt'),
      ];
      const result = validateAssembly(nodes, []);
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('Multiple prompt nodes found. Only one prompt node is allowed.');
    });

    it('passes validation with single prompt node', () => {
      const nodes = [createPromptNode('prompt-1', 'Valid prompt')];
      const result = validateAssembly(nodes, []);
      expect(result.valid).toBe(true);
      expect(result.errors.length).toBe(0);
    });

    it('warns about disconnected nodes', () => {
      const nodes = [
        createPromptNode('prompt-1', 'Prompt'),
        createMemoryNode('memory-1', 'Disconnected memory'),
      ];
      const result = validateAssembly(nodes, []);
      expect(result.valid).toBe(false);
      expect(result.errors.some((e) => e.includes('not connected'))).toBe(true);
    });
  });
});
