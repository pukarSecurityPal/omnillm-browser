/**
 * OmniLLM - Database Initialization
 *
 * Handles SQLite database setup, migrations, and connection management.
 * Uses sql.js for SQLite in-memory/file operations.
 *
 * @see PRD.md Section 6: Data Layer
 * @see PRD.md Section 7: Data Models
 */

import initSqlJs, { type Database as SqlJsDatabase } from 'sql.js';
import { app } from 'electron';
import { join } from 'path';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';

let db: SqlJsDatabase | null = null;
let dbPath: string = '';

/**
 * Database schema SQL statements
 *
 * TODO [F002, F003, F004, F007]: Complete all table definitions
 */
const SCHEMA = `
-- Users table for subscription tracking
-- TODO [F011]: Add Stripe fields
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT,
  display_name TEXT,
  subscription_status TEXT DEFAULT 'trial',
  trial_started_at TEXT NOT NULL,
  subscription_expires_at TEXT,
  stripe_customer_id TEXT,
  prompts_sent_count INTEGER DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- Memories table
-- TODO [F002]: Memory Management
CREATE TABLE IF NOT EXISTS memories (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT DEFAULT 'other',
  tags TEXT, -- JSON array stored as text
  token_count INTEGER DEFAULT 0,
  deleted_at TEXT, -- Soft delete
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_memories_category ON memories(category);
CREATE INDEX IF NOT EXISTS idx_memories_deleted ON memories(deleted_at);

-- Instructions table
-- TODO [F003]: Instructions Management
CREATE TABLE IF NOT EXISTS instructions (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  scope TEXT DEFAULT 'global',
  priority INTEGER DEFAULT 5,
  project_id TEXT,
  is_active INTEGER DEFAULT 1,
  token_count INTEGER DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (project_id) REFERENCES projects(id)
);

CREATE INDEX IF NOT EXISTS idx_instructions_scope ON instructions(scope);
CREATE INDEX IF NOT EXISTS idx_instructions_project ON instructions(project_id);

-- Projects table
-- TODO [F007]: Project Management
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  color TEXT DEFAULT '#3B82F6',
  icon TEXT DEFAULT '📁',
  default_models TEXT, -- JSON array
  default_canvas_layout_id TEXT,
  is_deletable INTEGER DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- Contexts table
-- TODO [F004]: Context Management
CREATE TABLE IF NOT EXISTS contexts (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  project_id TEXT NOT NULL,
  source_type TEXT DEFAULT 'manual',
  source_reference TEXT,
  tags TEXT, -- JSON array
  token_count INTEGER DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (project_id) REFERENCES projects(id)
);

CREATE INDEX IF NOT EXISTS idx_contexts_project ON contexts(project_id);

-- Canvas layouts table
-- TODO [F005]: Visual Canvas Prompt Composition
CREATE TABLE IF NOT EXISTS canvas_layouts (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  project_id TEXT,
  nodes TEXT NOT NULL, -- JSON
  edges TEXT NOT NULL, -- JSON
  zoom REAL DEFAULT 1.0,
  pan_x REAL DEFAULT 0,
  pan_y REAL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (project_id) REFERENCES projects(id)
);

-- Prompt executions (history)
-- TODO [F008]: Conversation History
CREATE TABLE IF NOT EXISTS prompt_executions (
  id TEXT PRIMARY KEY,
  project_id TEXT,
  raw_prompt TEXT NOT NULL,
  assembled_prompt TEXT NOT NULL,
  connected_memory_ids TEXT, -- JSON array
  connected_instruction_ids TEXT, -- JSON array
  connected_context_ids TEXT, -- JSON array
  target_providers TEXT NOT NULL, -- JSON array
  execution_mode TEXT DEFAULT 'single',
  responses TEXT, -- JSON object
  total_tokens_used INTEGER DEFAULT 0,
  execution_started_at TEXT NOT NULL,
  execution_completed_at TEXT,
  FOREIGN KEY (project_id) REFERENCES projects(id)
);

CREATE INDEX IF NOT EXISTS idx_executions_project ON prompt_executions(project_id);
CREATE INDEX IF NOT EXISTS idx_executions_date ON prompt_executions(execution_started_at);
`;

const DEFAULT_DATA = `
-- Insert default projects
INSERT OR IGNORE INTO projects (id, name, description, color, icon, is_deletable, created_at, updated_at)
VALUES
  ('personal', 'Personal', 'Default project for personal prompts', '#3B82F6', '🏠', 0, datetime('now'), datetime('now')),
  ('quick', 'Quick Prompts', 'One-off queries without project context', '#F59E0B', '⚡', 0, datetime('now'), datetime('now'));
`;

/**
 * Initializes the SQLite database using sql.js
 *
 * TODO: Add encryption support using user-derived key
 */
export async function initializeDatabase(): Promise<void> {
  const userDataPath = app.getPath('userData');
  const dbDir = join(userDataPath, 'data');

  // Ensure directory exists
  if (!existsSync(dbDir)) {
    mkdirSync(dbDir, { recursive: true });
  }

  dbPath = join(dbDir, 'omnillm.sqlite');

  try {
    // Initialize sql.js
    const SQL = await initSqlJs();

    // Load existing database or create new one
    if (existsSync(dbPath)) {
      const fileBuffer = readFileSync(dbPath);
      db = new SQL.Database(fileBuffer);
    } else {
      db = new SQL.Database();
    }

    // Run schema
    db.run(SCHEMA);

    // Insert default data (use try-catch for OR IGNORE behavior)
    try {
      db.run(DEFAULT_DATA);
    } catch {
      // Ignore duplicate key errors
    }

    // Save to disk
    saveDatabase();

    console.log('Database initialized at:', dbPath);
  } catch (error) {
    console.error('Failed to initialize database:', error);
    throw error;
  }
}

/**
 * Saves the database to disk
 */
export function saveDatabase(): void {
  if (db && dbPath) {
    const data = db.export();
    const buffer = Buffer.from(data);
    writeFileSync(dbPath, buffer);
  }
}

/**
 * Returns the database instance
 */
export function getDatabase(): SqlJsDatabase | null {
  return db;
}

/**
 * Closes the database connection
 */
export function closeDatabase(): void {
  if (db) {
    saveDatabase();
    db.close();
    db = null;
  }
}
