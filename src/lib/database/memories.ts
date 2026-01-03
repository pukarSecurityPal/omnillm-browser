/**
 * OmniLLM - Memory Database Operations
 *
 * @see PRD.md F002: Persistent Memory System
 */

import type { Memory, UUID } from '../../types/models';

/**
 * List all memories with optional filtering
 */
export async function listMemories(options?: {
  category?: Memory['category'];
  search?: string;
  limit?: number;
  offset?: number;
}): Promise<{ memories: Memory[]; total: number }> {
  // TODO [F002]: Implement via IPC
  const result = await window.omnillm?.memories?.list(options);
  return result || { memories: [], total: 0 };
}

/**
 * Get a single memory by ID
 */
export async function getMemory(id: UUID): Promise<Memory | null> {
  // TODO [F002]: Implement via IPC
  const result = await window.omnillm?.memories?.get(id);
  return result || null;
}

/**
 * Create a new memory
 */
export async function createMemory(data: {
  title: string;
  content: string;
  category: Memory['category'];
  tags?: string[];
}): Promise<Memory> {
  // TODO [F002]: Implement via IPC
  const result = await window.omnillm?.memories?.create(data);
  if (!result) throw new Error('Failed to create memory');
  return result;
}

/**
 * Update an existing memory
 */
export async function updateMemory(
  id: UUID,
  data: Partial<Omit<Memory, 'id' | 'createdAt' | 'updatedAt'>>
): Promise<Memory> {
  // TODO [F002]: Implement via IPC
  const result = await window.omnillm?.memories?.update(id, data);
  if (!result) throw new Error('Failed to update memory');
  return result;
}

/**
 * Soft delete a memory
 */
export async function deleteMemory(id: UUID): Promise<void> {
  // TODO [F002]: Implement via IPC
  await window.omnillm?.memories?.delete(id);
}

/**
 * Search memories by content
 */
export async function searchMemories(query: string): Promise<Memory[]> {
  // TODO [F002]: Implement full-text search via IPC
  const result = await window.omnillm?.memories?.search(query);
  return result || [];
}
