/**
 * OmniLLM - Electron Main Process Entry Point
 *
 * This file initializes the Electron application, creates the main window,
 * sets up IPC handlers, and manages the application lifecycle.
 *
 * @see PRD.md Section 6: Technical Architecture
 */

import { app, BrowserWindow, session } from 'electron';
import { join } from 'path';
import { initializeDatabase } from './database';
import { initializeKeychain } from './keychain';
import { setupIpcHandlers } from './ipc-handlers';
import { createMainWindow, getMainWindow } from './window';

// Prevent multiple instances
const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const mainWindow = getMainWindow();
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

/**
 * Initialize provider session partitions for isolated authentication
 * Each provider gets its own session to prevent cookie conflicts
 *
 * TODO [F001]: Implement full session isolation per provider
 */
function initializeProviderSessions(): void {
  const providers = ['openai', 'anthropic', 'google', 'xai', 'local'];

  providers.forEach((providerId) => {
    const partition = `persist:provider-${providerId}`;
    const providerSession = session.fromPartition(partition);

    // Configure session settings
    providerSession.setPermissionRequestHandler((_webContents, permission, callback) => {
      // Allow necessary permissions for auth flows
      const allowedPermissions = ['clipboard-read', 'notifications'];
      callback(allowedPermissions.includes(permission));
    });
  });
}

/**
 * Configure Content Security Policy for the renderer
 * In development, we need to allow unsafe-inline and unsafe-eval for Vite HMR
 */
function configureCSP(): void {
  const isDev = process.env.NODE_ENV !== 'production';

  // Skip CSP in development to allow Vite HMR
  if (isDev) {
    return;
  }

  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': [
          "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:;",
        ],
      },
    });
  });
}

// Application ready handler
app.whenReady().then(async () => {
  // Initialize keychain for secure credential storage
  initializeKeychain();

  // Initialize database
  // TODO [F002]: Database stores memories, instructions, contexts
  await initializeDatabase();

  // Set up IPC handlers for renderer communication
  setupIpcHandlers();

  // Initialize provider sessions
  initializeProviderSessions();

  // Configure CSP
  configureCSP();

  // Create main window
  createMainWindow();

  // macOS: Re-create window when dock icon is clicked
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

// Quit when all windows are closed (except on macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Security: Prevent new window creation
app.on('web-contents-created', (_event, contents) => {
  contents.setWindowOpenHandler(() => {
    return { action: 'deny' };
  });
});

// Handle unhandled errors
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});
