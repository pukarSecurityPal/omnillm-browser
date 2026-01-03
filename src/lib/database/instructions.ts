/**
 * OmniLLM - Instruction Database Operations
 *
 * @see PRD.md F003: Custom Instructions System
 */

import type { Instruction, UUID } from '../../types/models';

/**
 * List all instructions with optional filtering
 */
export async function listInstructions(options?: {
  scope?: Instruction['scope'];
  projectId?: UUID;
  isActive?: boolean;
}): Promise<Instruction[]> {
  // TODO [F003]: Implement via IPC
  const result = await window.omnillm?.instructions?.list(options);
  return result || [];
}

/**
 * Get a single instruction by ID
 */
export async function getInstruction(id: UUID): Promise<Instruction | null> {
  // TODO [F003]: Implement via IPC
  const result = await window.omnillm?.instructions?.get(id);
  return result || null;
}

/**
 * Create a new instruction
 */
export async function createInstruction(data: {
  title: string;
  content: string;
  scope: Instruction['scope'];
  priority?: number;
  projectId?: UUID;
}): Promise<Instruction> {
  // TODO [F003]: Implement via IPC
  const result = await window.omnillm?.instructions?.create(data);
  if (!result) throw new Error('Failed to create instruction');
  return result;
}

/**
 * Update an existing instruction
 */
export async function updateInstruction(
  id: UUID,
  data: Partial<Omit<Instruction, 'id' | 'createdAt' | 'updatedAt'>>
): Promise<Instruction> {
  // TODO [F003]: Implement via IPC
  const result = await window.omnillm?.instructions?.update(id, data);
  if (!result) throw new Error('Failed to update instruction');
  return result;
}

/**
 * Delete an instruction
 */
export async function deleteInstruction(id: UUID): Promise<void> {
  // TODO [F003]: Implement via IPC
  await window.omnillm?.instructions?.delete(id);
}

/**
 * Toggle instruction active state
 */
export async function toggleInstructionActive(id: UUID): Promise<Instruction> {
  const instruction = await getInstruction(id);
  if (!instruction) throw new Error('Instruction not found');
  return updateInstruction(id, { isActive: !instruction.isActive });
}

/**
 * Reorder instruction priority
 */
export async function reorderInstructions(
  ids: UUID[],
  priorities: number[]
): Promise<void> {
  // TODO [F003]: Implement bulk update via IPC
  await Promise.all(
    ids.map((id, index) => updateInstruction(id, { priority: priorities[index] }))
  );
}
