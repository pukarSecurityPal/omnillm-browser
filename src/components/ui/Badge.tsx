/**
 * OmniLLM - Badge Component
 */

import { ReactNode } from 'react';
import { clsx } from 'clsx';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
        {
          'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300':
            variant === 'default',
          'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300':
            variant === 'success',
          'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300':
            variant === 'warning',
          'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300':
            variant === 'danger',
        },
        className
      )}
    >
      {children}
    </span>
  );
}
