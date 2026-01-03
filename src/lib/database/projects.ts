/**
 * OmniLLM - Project Database Operations
 *
 * @see PRD.md F007: Project-Scoped Context
 */

import type { Project, UUID } from '../../types/models';

/**
 * List all projects
 */
export async function listProjects(): Promise<Project[]> {
  // TODO [F007]: Implement via IPC
  const result = await window.omnillm?.projects?.list();
  return result || [];
}

/**
 * Get a single project by ID
 */
export async function getProject(id: UUID): Promise<Project | null> {
  // TODO [F007]: Implement via IPC
  const result = await window.omnillm?.projects?.get(id);
  return result || null;
}

/**
 * Create a new project
 */
export async function createProject(data: {
  name: string;
  description?: string;
  color?: string;
  icon?: string;
}): Promise<Project> {
  // TODO [F007]: Implement via IPC
  const result = await window.omnillm?.projects?.create(data);
  if (!result) throw new Error('Failed to create project');
  return result;
}

/**
 * Update an existing project
 */
export async function updateProject(
  id: UUID,
  data: Partial<Omit<Project, 'id' | 'createdAt' | 'updatedAt'>>
): Promise<Project> {
  // TODO [F007]: Implement via IPC
  const result = await window.omnillm?.projects?.update(id, data);
  if (!result) throw new Error('Failed to update project');
  return result;
}

/**
 * Delete a project
 */
export async function deleteProject(id: UUID): Promise<void> {
  // TODO [F007]: Implement via IPC
  await window.omnillm?.projects?.delete(id);
}

/**
 * Get the default project (Personal Workspace)
 */
export async function getDefaultProject(): Promise<Project | null> {
  const projects = await listProjects();
  return projects.find((p) => !p.isDeletable) || null;
}

/**
 * Set project default models
 */
export async function setProjectDefaultModels(
  id: UUID,
  models: string[]
): Promise<Project> {
  return updateProject(id, { defaultModels: models });
}
