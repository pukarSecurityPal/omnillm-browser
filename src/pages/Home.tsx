/**
 * OmniLLM - Home Page (Main Workspace)
 *
 * The primary workspace featuring:
 * - Left sidebar with memories, instructions, and contexts
 * - Center canvas for visual prompt composition
 * - Right panel for responses
 * - Bottom toolbar for model selection
 *
 * @see PRD.md F005: Visual Canvas Prompt Composition
 * @see PRD.md Appendix: Main Application Window wireframe
 */

import { AppShell } from '../components/layout/AppShell';
import { Sidebar } from '../components/layout/Sidebar';
import { Canvas } from '../components/canvas/Canvas';
import { ResponsePanel } from '../components/responses/ResponsePanel';
import { Toolbar } from '../components/layout/Toolbar';
import { useUIStore } from '../stores/ui-store';

export function Home() {
  const { isResponsePanelOpen } = useUIStore();

  return (
    <AppShell>
      <div className="flex h-full">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Canvas */}
          <div className="flex-1 relative">
            <Canvas />
          </div>

          {/* Bottom Toolbar */}
          <Toolbar />
        </div>

        {/* Response Panel (Right) */}
        {isResponsePanelOpen && <ResponsePanel />}
      </div>
    </AppShell>
  );
}
