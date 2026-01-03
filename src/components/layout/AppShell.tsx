/**
 * OmniLLM - App Shell Layout
 *
 * Main application layout wrapper that includes:
 * - Header with project selector
 * - Main content area (children)
 * - Trial/subscription banner
 *
 * @see PRD.md Appendix: Main Application Window wireframe
 */

import { ReactNode } from 'react';
import { Header } from './Header';
import { useUIStore } from '../../stores/ui-store';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { trialBannerVisible, trialDaysRemaining } = useUIStore();

  return (
    <div className="h-screen flex flex-col bg-gray-100 dark:bg-gray-900">
      {/* Trial Banner */}
      {trialBannerVisible && (
        <div className="bg-blue-500 text-white px-4 py-2 text-sm flex items-center justify-between">
          <span>
            Your free trial ends in {trialDaysRemaining} days. Subscribe to keep access.
          </span>
          <button className="bg-white text-blue-500 px-3 py-1 rounded text-sm font-medium hover:bg-blue-50">
            Subscribe Now
          </button>
        </div>
      )}

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">{children}</main>
    </div>
  );
}
