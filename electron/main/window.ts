/**
 * OmniLLM - Window Management
 *
 * Handles creation and management of the main application window.
 *
 * @see PRD.md Section 6: Technical Architecture
 */

import { BrowserWindow, shell } from 'electron';
import { join } from 'path';
import { is } from '@electron-toolkit/utils';

let mainWindow: BrowserWindow | null = null;

/**
 * Creates the main application window with secure defaults
 *
 * Security considerations (from PRD):
 * - nodeIntegration: false
 * - contextIsolation: true
 * - sandbox: true
 */
export function createMainWindow(): BrowserWindow {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    show: false,
    autoHideMenuBar: true,
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 16, y: 16 },
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webviewTag: false,
    },
  });

  // Show window when ready
  mainWindow.on('ready-to-show', () => {
    mainWindow?.show();
  });

  // Handle external links
  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url);
    return { action: 'deny' };
  });

  // Load the app
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL']);
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'));
  }

  // Clean up on close
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  return mainWindow;
}

/**
 * Returns the main window instance
 */
export function getMainWindow(): BrowserWindow | null {
  return mainWindow;
}

/**
 * Creates a provider authentication window
 *
 * TODO [F001]: Implement embedded BrowserView for provider auth
 *
 * @param providerId - The provider to authenticate
 * @param authUrl - The provider's login URL
 */
export function createProviderAuthWindow(
  _providerId: string,
  _authUrl: string
): BrowserWindow | null {
  // TODO [F001]: Create isolated BrowserView for provider authentication
  // Each provider should use its own session partition: `persist:provider-${providerId}`
  console.log('TODO: Implement provider auth window');
  return null;
}
