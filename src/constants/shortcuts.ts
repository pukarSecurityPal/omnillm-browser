/**
 * OmniLLM - Keyboard Shortcuts
 *
 * Keyboard shortcut definitions for the application.
 * @see PRD.md Section 4: User Experience
 */

export interface Shortcut {
  key: string;
  modifiers: ('ctrl' | 'alt' | 'shift' | 'meta')[];
  description: string;
  action: string;
}

// Platform-specific modifier key
export const MOD_KEY = navigator.platform.includes('Mac') ? 'meta' : 'ctrl';

export const SHORTCUTS: Record<string, Shortcut> = {
  // Global shortcuts
  EXECUTE_PROMPT: {
    key: 'Enter',
    modifiers: [MOD_KEY],
    description: 'Execute prompt',
    action: 'execute',
  },
  CANCEL_EXECUTION: {
    key: 'Escape',
    modifiers: [],
    description: 'Cancel execution',
    action: 'cancel',
  },
  TOGGLE_SIDEBAR: {
    key: 'b',
    modifiers: [MOD_KEY],
    description: 'Toggle sidebar',
    action: 'toggleSidebar',
  },
  TOGGLE_SETTINGS: {
    key: ',',
    modifiers: [MOD_KEY],
    description: 'Open settings',
    action: 'openSettings',
  },

  // Canvas shortcuts
  ZOOM_IN: {
    key: '=',
    modifiers: [MOD_KEY],
    description: 'Zoom in',
    action: 'zoomIn',
  },
  ZOOM_OUT: {
    key: '-',
    modifiers: [MOD_KEY],
    description: 'Zoom out',
    action: 'zoomOut',
  },
  ZOOM_RESET: {
    key: '0',
    modifiers: [MOD_KEY],
    description: 'Reset zoom',
    action: 'zoomReset',
  },
  DELETE_NODE: {
    key: 'Backspace',
    modifiers: [],
    description: 'Delete selected node',
    action: 'deleteNode',
  },
  DUPLICATE_NODE: {
    key: 'd',
    modifiers: [MOD_KEY],
    description: 'Duplicate selected node',
    action: 'duplicateNode',
  },
  SELECT_ALL: {
    key: 'a',
    modifiers: [MOD_KEY],
    description: 'Select all nodes',
    action: 'selectAll',
  },

  // Editor shortcuts
  SAVE: {
    key: 's',
    modifiers: [MOD_KEY],
    description: 'Save canvas',
    action: 'save',
  },
  UNDO: {
    key: 'z',
    modifiers: [MOD_KEY],
    description: 'Undo',
    action: 'undo',
  },
  REDO: {
    key: 'z',
    modifiers: [MOD_KEY, 'shift'],
    description: 'Redo',
    action: 'redo',
  },

  // Navigation shortcuts
  NEW_MEMORY: {
    key: 'm',
    modifiers: [MOD_KEY, 'shift'],
    description: 'New memory',
    action: 'newMemory',
  },
  NEW_INSTRUCTION: {
    key: 'i',
    modifiers: [MOD_KEY, 'shift'],
    description: 'New instruction',
    action: 'newInstruction',
  },
  NEW_CONTEXT: {
    key: 'c',
    modifiers: [MOD_KEY, 'shift'],
    description: 'New context',
    action: 'newContext',
  },
  NEW_PROJECT: {
    key: 'p',
    modifiers: [MOD_KEY, 'shift'],
    description: 'New project',
    action: 'newProject',
  },
};

// Get display string for shortcut
export function formatShortcut(shortcut: Shortcut): string {
  const isMac = navigator.platform.includes('Mac');
  const modSymbols = {
    ctrl: isMac ? '⌃' : 'Ctrl',
    alt: isMac ? '⌥' : 'Alt',
    shift: isMac ? '⇧' : 'Shift',
    meta: isMac ? '⌘' : 'Win',
  };

  const parts = shortcut.modifiers.map((mod) => modSymbols[mod]);
  parts.push(shortcut.key.toUpperCase());

  return parts.join(isMac ? '' : '+');
}
