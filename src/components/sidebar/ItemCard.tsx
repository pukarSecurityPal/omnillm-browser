/**
 * OmniLLM - Item Card Component
 *
 * Reusable card for sidebar items (memories, instructions, contexts).
 */

import { clsx } from 'clsx';

interface ItemCardProps {
  title: string;
  preview: string;
  tokenCount: number;
  color: 'purple' | 'green' | 'orange';
  badge?: string;
  draggable?: boolean;
  onDragStart?: (e: React.DragEvent) => void;
  onClick?: () => void;
}

const colorClasses = {
  purple: 'border-l-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20',
  green: 'border-l-green-500 hover:bg-green-50 dark:hover:bg-green-900/20',
  orange: 'border-l-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20',
};

export function ItemCard({
  title,
  preview,
  tokenCount,
  color,
  badge,
  draggable,
  onDragStart,
  onClick,
}: ItemCardProps) {
  const truncatedPreview = preview.length > 50 ? preview.slice(0, 50) + '...' : preview;

  return (
    <div
      className={clsx(
        'p-2 rounded-lg border-l-4 bg-white dark:bg-gray-800 cursor-pointer transition-colors',
        colorClasses[color],
        draggable && 'cursor-grab active:cursor-grabbing'
      )}
      draggable={draggable}
      onDragStart={onDragStart}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <span className="text-sm font-medium text-gray-900 dark:text-white truncate flex-1">
          {title}
        </span>
        <span className="text-xs text-gray-400 ml-2">{tokenCount} tk</span>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">
        {truncatedPreview}
      </p>
      {badge && (
        <span className="inline-block mt-1 text-xs px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded">
          {badge}
        </span>
      )}
    </div>
  );
}
