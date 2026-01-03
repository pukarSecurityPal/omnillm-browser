/**
 * OmniLLM - Header Component
 *
 * Top header bar with:
 * - App logo
 * - Project selector dropdown
 * - Settings and user menu
 *
 * @see PRD.md Appendix: Main Application Window wireframe
 */

import { Settings, User, ChevronDown, History, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Dropdown } from '../ui/Dropdown';
import { Badge } from '../ui/Badge';
import { useProjectStore } from '../../stores/project-store';
import { useUIStore } from '../../stores/ui-store';

export function Header() {
  const navigate = useNavigate();
  const { currentProject, projects, setCurrentProject } = useProjectStore();
  const { subscriptionStatus } = useUIStore();

  return (
    <header className="h-12 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 drag-region">
      {/* Left: Logo and Project Selector */}
      <div className="flex items-center gap-4 no-drag">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-gray-900 dark:text-white hidden sm:block">
            OmniLLM
          </span>
        </div>

        {/* Project Selector */}
        <Dropdown
          trigger={
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: currentProject?.color || '#3B82F6' }}
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                {currentProject?.name || 'Personal'}
              </span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
          }
          items={projects.map((project) => ({
            label: project.name,
            icon: (
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: project.color }}
              />
            ),
            onClick: () => setCurrentProject(project.id),
          }))}
        />
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 no-drag">
        {/* Subscription Badge */}
        <Badge variant={subscriptionStatus === 'active' ? 'success' : 'default'}>
          {subscriptionStatus === 'active' ? 'PRO' : 'TRIAL'}
        </Badge>

        {/* History */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/history')}
          title="Conversation History"
        >
          <History className="w-4 h-4" />
        </Button>

        {/* Settings */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/settings')}
          title="Settings"
        >
          <Settings className="w-4 h-4" />
        </Button>

        {/* User Menu */}
        <Button variant="ghost" size="sm" title="Account">
          <User className="w-4 h-4" />
        </Button>
      </div>
    </header>
  );
}
