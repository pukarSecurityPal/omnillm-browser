/**
 * OmniLLM - Context Database Operations
 *
 * @see PRD.md F007: Project-Scoped Context
 */

import type { Context, UUID } from '../../types/models';

/**
 * List all contexts with optional filtering
 */
export async function listContexts(options?: {
  projectId?: UUID;
  sourceType?: Context['sourceType'];
  search?: string;
}): Promise<Context[]> {
  // TODO [F007]: Implement via IPC
  const result = await window.omnillm?.contexts?.list(options);
  return result || [];
}

/**
 * Get a single context by ID
 */
export async function getContext(id: UUID): Promise<Context | null> {
  // TODO [F007]: Implement via IPC
  const result = await window.omnillm?.contexts?.get(id);
  return result || null;
}

/**
 * Create a new context
 */
export async function createContext(data: {
  title: string;
  content: string;
  projectId: UUID;
  sourceType: Context['sourceType'];
  sourceReference?: string;
  tags?: string[];
}): Promise<Context> {
  // TODO [F007]: Implement via IPC
  const result = await window.omnillm?.contexts?.create(data);
  if (!result) throw new Error('Failed to create context');
  return result;
}

/**
 * Update an existing context
 */
export async function updateContext(
  id: UUID,
  data: Partial<Omit<Context, 'id' | 'createdAt' | 'updatedAt'>>
): Promise<Context> {
  // TODO [F007]: Implement via IPC
  const result = await window.omnillm?.contexts?.update(id, data);
  if (!result) throw new Error('Failed to update context');
  return result;
}

/**
 * Delete a context
 */
export async function deleteContext(id: UUID): Promise<void> {
  // TODO [F007]: Implement via IPC
  await window.omnillm?.contexts?.delete(id);
}

/**
 * Import context from URL
 */
export async function importContextFromUrl(
  url: string,
  projectId: UUID
): Promise<Context> {
  // TODO [F007]: Implement URL import via IPC
  const result = await window.omnillm?.contexts?.importUrl({ url, projectId });
  if (!result) throw new Error('Failed to import context from URL');
  return result;
}

/**
 * Import context from file
 */
export async function importContextFromFile(
  filePath: string,
  projectId: UUID
): Promise<Context> {
  // TODO [F007]: Implement file import via IPC
  const result = await window.omnillm?.contexts?.importFile({ filePath, projectId });
  if (!result) throw new Error('Failed to import context from file');
  return result;
}
