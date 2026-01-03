/**
 * OmniLLM - Connection Edge Component
 *
 * Custom edge that displays injection order.
 *
 * @see PRD.md F005: Visual Canvas Prompt Composition
 */

import { memo } from 'react';
import { BaseEdge, EdgeProps, getBezierPath, EdgeLabelRenderer } from '@xyflow/react';

interface ConnectionEdgeData {
  injectionOrder: number;
}

export const ConnectionEdge = memo(
  ({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    data,
    markerEnd,
  }: EdgeProps<ConnectionEdgeData>) => {
    const [edgePath, labelX, labelY] = getBezierPath({
      sourceX,
      sourceY,
      sourcePosition,
      targetX,
      targetY,
      targetPosition,
    });

    return (
      <>
        <BaseEdge
          id={id}
          path={edgePath}
          markerEnd={markerEnd}
          style={{
            stroke: '#94a3b8',
            strokeWidth: 2,
          }}
        />
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: 'all',
            }}
            className="bg-white dark:bg-gray-800 text-xs font-medium text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full border border-gray-200 dark:border-gray-700 shadow-sm"
          >
            {data?.injectionOrder || '?'}
          </div>
        </EdgeLabelRenderer>
      </>
    );
  }
);

ConnectionEdge.displayName = 'ConnectionEdge';
