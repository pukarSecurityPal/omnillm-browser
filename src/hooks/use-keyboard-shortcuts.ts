/**
 * OmniLLM - Keyboard Shortcuts Hook
 *
 * Hook for handling keyboard shortcuts.
 */

import { useEffect, useCallback } from 'react';
import { SHORTCUTS, type Shortcut } from '../constants/shortcuts';

type ShortcutHandler = () => void;

interface UseKeyboardShortcutsOptions {
  enabled?: boolean;
}

/**
 * Hook to register keyboard shortcut handlers
 */
export function useKeyboardShortcuts(
  handlers: Partial<Record<keyof typeof SHORTCUTS, ShortcutHandler>>,
  options: UseKeyboardShortcutsOptions = {}
) {
  const { enabled = true } = options;

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled) return;

      // Don't trigger shortcuts when typing in inputs
      const target = event.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        // Only allow escape to work in inputs
        if (event.key !== 'Escape') return;
      }

      for (const [name, shortcut] of Object.entries(SHORTCUTS)) {
        if (matchesShortcut(event, shortcut)) {
          const handler = handlers[name as keyof typeof SHORTCUTS];
          if (handler) {
            event.preventDefault();
            handler();
            return;
          }
        }
      }
    },
    [handlers, enabled]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}

/**
 * Check if a keyboard event matches a shortcut
 */
function matchesShortcut(event: KeyboardEvent, shortcut: Shortcut): boolean {
  if (event.key.toLowerCase() !== shortcut.key.toLowerCase()) return false;

  const isMac = navigator.platform.includes('Mac');

  for (const mod of shortcut.modifiers) {
    switch (mod) {
      case 'ctrl':
        if (!event.ctrlKey) return false;
        break;
      case 'alt':
        if (!event.altKey) return false;
        break;
      case 'shift':
        if (!event.shiftKey) return false;
        break;
      case 'meta':
        if (isMac) {
          if (!event.metaKey) return false;
        } else {
          if (!event.ctrlKey) return false;
        }
        break;
    }
  }

  // Make sure no extra modifiers are pressed
  const expectedMods = new Set(shortcut.modifiers);
  if (event.ctrlKey && !expectedMods.has('ctrl') && !expectedMods.has('meta')) return false;
  if (event.altKey && !expectedMods.has('alt')) return false;
  if (event.shiftKey && !expectedMods.has('shift')) return false;
  if (event.metaKey && !expectedMods.has('meta')) return false;

  return true;
}

/**
 * Hook for a single keyboard shortcut
 */
export function useKeyboardShortcut(
  shortcutName: keyof typeof SHORTCUTS,
  handler: ShortcutHandler,
  options: UseKeyboardShortcutsOptions = {}
) {
  useKeyboardShortcuts({ [shortcutName]: handler }, options);
}
