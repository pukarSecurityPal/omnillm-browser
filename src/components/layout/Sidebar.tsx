/**
 * OmniLLM - Sidebar Component
 *
 * Left sidebar with expandable sections for:
 * - Memories
 * - Instructions
 * - Contexts
 *
 * @see PRD.md F002, F003, F004: Memory, Instruction, Context Management
 */

import { useState } from 'react';
import { ChevronDown, ChevronRight, Plus, Brain, BookOpen, FileText } from 'lucide-react';
import { MemoryPanel } from '../sidebar/MemoryPanel';
import { InstructionPanel } from '../sidebar/InstructionPanel';
import { ContextPanel } from '../sidebar/ContextPanel';

type Section = 'memories' | 'instructions' | 'contexts';

export function Sidebar() {
  const [expandedSections, setExpandedSections] = useState<Section[]>([
    'memories',
    'instructions',
    'contexts',
  ]);

  const toggleSection = (section: Section) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const sections: { id: Section; label: string; icon: React.ReactNode; color: string }[] = [
    {
      id: 'memories',
      label: 'Memories',
      icon: <Brain className="w-4 h-4" />,
      color: 'text-purple-500',
    },
    {
      id: 'instructions',
      label: 'Instructions',
      icon: <BookOpen className="w-4 h-4" />,
      color: 'text-green-500',
    },
    {
      id: 'contexts',
      label: 'Contexts',
      icon: <FileText className="w-4 h-4" />,
      color: 'text-orange-500',
    },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      {/* Sections */}
      <div className="flex-1 overflow-y-auto">
        {sections.map((section) => {
          const isExpanded = expandedSections.includes(section.id);

          return (
            <div key={section.id} className="border-b border-gray-100 dark:border-gray-700">
              {/* Section Header */}
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <div className="flex items-center gap-2">
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  )}
                  <span className={section.color}>{section.icon}</span>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    {section.label}
                  </span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    // TODO: Open create modal for this section
                    console.log(`TODO: Create new ${section.id}`);
                  }}
                  className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                  title={`Add ${section.label.slice(0, -1)}`}
                >
                  <Plus className="w-4 h-4 text-gray-400" />
                </button>
              </button>

              {/* Section Content */}
              {isExpanded && (
                <div className="px-2 pb-2">
                  {section.id === 'memories' && <MemoryPanel />}
                  {section.id === 'instructions' && <InstructionPanel />}
                  {section.id === 'contexts' && <ContextPanel />}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
