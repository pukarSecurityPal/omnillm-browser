/**
 * OmniLLM - Keychain Integration
 *
 * Securely stores credentials using Electron's safeStorage API.
 * Falls back to in-memory storage if safeStorage is not available.
 *
 * @see PRD.md Section 6: Security Requirements
 */

import { safeStorage } from 'electron';
import { app } from 'electron';
import { join } from 'path';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'fs';

const SERVICE_NAME = 'OmniLLM';

// In-memory fallback storage
const memoryStore = new Map<string, string>();

// File-based encrypted storage path
let storagePath: string | null = null;
let credentials: Record<string, string> = {};

/**
 * Initialize the credential storage
 */
export function initializeKeychain(): void {
  const userDataPath = app.getPath('userData');
  const secureDir = join(userDataPath, 'secure');

  if (!existsSync(secureDir)) {
    mkdirSync(secureDir, { recursive: true });
  }

  storagePath = join(secureDir, 'credentials.enc');

  // Load existing credentials
  if (existsSync(storagePath)) {
    try {
      const encrypted = readFileSync(storagePath);
      if (safeStorage.isEncryptionAvailable()) {
        const decrypted = safeStorage.decryptString(encrypted);
        credentials = JSON.parse(decrypted);
      }
    } catch (error) {
      console.error('Failed to load credentials:', error);
      credentials = {};
    }
  }
}

/**
 * Save credentials to disk
 */
function saveCredentials(): void {
  if (!storagePath) return;

  try {
    if (safeStorage.isEncryptionAvailable()) {
      const data = JSON.stringify(credentials);
      const encrypted = safeStorage.encryptString(data);
      writeFileSync(storagePath, encrypted);
    }
  } catch (error) {
    console.error('Failed to save credentials:', error);
  }
}

/**
 * Stores a credential securely
 *
 * @param key - The credential identifier (e.g., 'provider-openai-api-key')
 * @param value - The credential value to store
 */
export async function setCredential(key: string, value: string): Promise<void> {
  const fullKey = `${SERVICE_NAME}:${key}`;

  if (safeStorage.isEncryptionAvailable()) {
    credentials[fullKey] = value;
    saveCredentials();
  } else {
    // Fallback to memory storage (less secure)
    memoryStore.set(fullKey, value);
    console.warn('safeStorage not available, using in-memory storage');
  }
}

/**
 * Retrieves a credential
 *
 * @param key - The credential identifier
 * @returns The credential value, or null if not found
 */
export async function getCredential(key: string): Promise<string | null> {
  const fullKey = `${SERVICE_NAME}:${key}`;

  if (safeStorage.isEncryptionAvailable()) {
    return credentials[fullKey] || null;
  } else {
    return memoryStore.get(fullKey) || null;
  }
}

/**
 * Removes a credential
 *
 * @param key - The credential identifier
 * @returns True if the credential was deleted, false otherwise
 */
export async function deleteCredential(key: string): Promise<boolean> {
  const fullKey = `${SERVICE_NAME}:${key}`;

  if (safeStorage.isEncryptionAvailable()) {
    if (fullKey in credentials) {
      delete credentials[fullKey];
      saveCredentials();
      return true;
    }
    return false;
  } else {
    return memoryStore.delete(fullKey);
  }
}

/**
 * Lists all credentials stored for OmniLLM
 *
 * @returns Array of credential keys (without SERVICE_NAME prefix)
 */
export async function listCredentials(): Promise<string[]> {
  const prefix = `${SERVICE_NAME}:`;

  if (safeStorage.isEncryptionAvailable()) {
    return Object.keys(credentials)
      .filter((k) => k.startsWith(prefix))
      .map((k) => k.slice(prefix.length));
  } else {
    return Array.from(memoryStore.keys())
      .filter((k) => k.startsWith(prefix))
      .map((k) => k.slice(prefix.length));
  }
}

// Credential key patterns
export const CREDENTIAL_KEYS = {
  providerApiKey: (providerId: string) => `provider-${providerId}-api-key`,
  providerSession: (providerId: string) => `provider-${providerId}-session`,
  encryptionKey: 'database-encryption-key',
} as const;
