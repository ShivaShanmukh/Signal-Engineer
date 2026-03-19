import { motion, AnimatePresence } from 'motion/react';
import type { LevelNode, LevelConnection } from '../levels/schema';

interface PuzzleRendererProps {
  nodes: LevelNode[];
  connections: LevelConnection[];
  isComplete: boolean;
  currentLayer: 1 | 2;
  dragging: boolean;
  dragStart: LevelNode | null;
  selectedNode: LevelNode | null;
  dragPosition: { x: number; y: number };
  wrongPathShake: boolean;
  completionMessage?: string;
  onNodeMouseDown: (node: LevelNode) => void;
  onNodeMouseUp: (node: LevelNode) => void;
  onSvgMouseMove: (e: React.MouseEvent<SVGSVGElement>) => void;
  onSvgMouseUp: () => void;
  onSvgMouseDown: () => void;
  onSvgTouchMove: (e: React.TouchEvent<SVGSVGElement>) => void;
  svgRef: React.RefObject<SVGSVGElement | null>;
}

function getNodeColor(node: LevelNode, isComplete: boolean) {
  if (isComplete) return 'var(--game-success)';
  if (node.type === 'start') return 'var(--game-success)';
  if (node.type === 'end') return 'var(--game-accent)';
  return 'var(--game-primary)';
}

function getNodeRadius(node: LevelNode) {
  if (node.type === 'start' || node.type === 'end') return 30;
  return 24;
}

export function PuzzleRenderer({
  nodes,
  connections,
  isComplete,
  currentLayer,
  dragging,
  dragStart,
  selectedNode,
  dragPosition,
  wrongPathShake,
  completionMessage,
  onNodeMouseDown,
  onNodeMouseUp,
  onSvgMouseMove,
  onSvgMouseUp,
  onSvgMouseDown,
  onSvgTouchMove,
  svgRef,
}: PuzzleRendererProps) {
  const inactiveConnections = connections.filter(c => !c.active);
  const activeConnections = connections.filter(c => c.active);

  return (
    <div
      className="w-full h-full flex items-center justify-center"
      onMouseUp={onSvgMouseUp}
      onTouchEnd={onSvgMouseUp}
      style={{ userSelect: 'none', touchAction: 'none' }}
    >
      <motion.svg
        ref={svgRef}
        width="600"
        height="500"
        onMouseDown={onSvgMouseDown}
        onMouseMove={onSvgMouseMove}
        onMouseUp={onSvgMouseUp}
        onTouchStart={onSvgMouseDown}
        onTouchMove={onSvgTouchMove}
        onTouchEnd={onSvgMouseUp}
        style={{ overflow: 'visible' }}
        animate={wrongPathShake ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        {inactiveConnections.map((conn, idx) => {
          const fromNode = nodes.find(n => n.id === conn.from);
          const toNode = nodes.find(n => n.id === conn.to);
          if (!fromNode || !toNode) return null;

          return (
            <line
              key={`inactive-${conn.from}-${conn.to}-${idx}`}
              x1={fromNode.x}
              y1={fromNode.y}
              x2={toNode.x}
              y2={toNode.y}
              stroke={conn.blocked ? 'rgba(239, 68, 68, 0.15)' : 'rgba(77, 166, 255, 0.2)'}
              strokeWidth="2"
              strokeDasharray="6 4"
              strokeLinecap="round"
            />
          );
        })}

        {activeConnections.map((conn, idx) => {
          const fromNode = nodes.find(n => n.id === conn.from);
          const toNode = nodes.find(n => n.id === conn.to);
          if (!fromNode || !toNode) return null;

          return (
            <g key={`conn-${conn.from}-${conn.to}-${idx}`}>
              <motion.line
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                stroke={isComplete ? 'var(--game-success)' : conn.blocked ? 'var(--game-error)' : 'var(--game-primary)'}
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.8 }}
                transition={{ duration: 0.5 }}
              />
              {isComplete && !conn.blocked && (
                <motion.circle
                  r="6"
                  fill="var(--game-success)"
                  initial={{ cx: fromNode.x, cy: fromNode.y, opacity: 0 }}
                  animate={{
                    cx: toNode.x,
                    cy: toNode.y,
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 1,
                    delay: idx * 0.3,
                    repeat: Infinity,
                    repeatDelay: 0.5,
                  }}
                  style={{ filter: 'drop-shadow(0 0 8px rgba(74, 222, 128, 0.8))' }}
                />
              )}
            </g>
          );
        })}

        {dragging && dragStart && (
          <motion.line
            x1={dragStart.x}
            y1={dragStart.y}
            x2={dragPosition.x}
            y2={dragPosition.y}
            stroke="var(--game-primary)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="8 4"
            opacity="0.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
          />
        )}

        {nodes.map(node => {
          const color = getNodeColor(node, isComplete);
          const radius = getNodeRadius(node);
          const isDraggable = !isComplete;
          const isSelected = selectedNode?.id === node.id && !dragging;

          return (
            <g
              key={`node-${node.id}-${currentLayer}`}
              onMouseDown={(e) => { e.stopPropagation(); onNodeMouseDown(node); }}
              onMouseUp={() => onNodeMouseUp(node)}
              onTouchStart={(e) => { e.preventDefault(); e.stopPropagation(); onNodeMouseDown(node); }}
              onTouchEnd={() => onNodeMouseUp(node)}
              style={{
                cursor: isDraggable ? 'pointer' : 'default',
                pointerEvents: 'all',
              }}
            >
              <circle
                cx={node.x}
                cy={node.y}
                r={radius + 8}
                fill={color}
                opacity={0.2}
                style={{ filter: 'blur(8px)' }}
              />

              {isSelected && (
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={radius + 12}
                  fill="none"
                  stroke={color}
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  animate={{ opacity: [0.8, 0.25, 0.8] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}

              <motion.circle
                cx={node.x}
                cy={node.y}
                r={radius}
                fill={color}
                stroke="white"
                strokeWidth={2}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                whileHover={isDraggable ? { scale: 1.1 } : {}}
                style={{ filter: `drop-shadow(0 0 12px ${color})` }}
              />

              <text
                x={node.x}
                y={node.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="white"
                fontSize="14"
                fontWeight="600"
                style={{ pointerEvents: 'none' }}
              >
                {node.label}
              </text>
            </g>
          );
        })}

        <AnimatePresence>
          {isComplete && completionMessage && (
            <motion.g
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <rect
                x="150" y="50" width="300" height="80" rx="12"
                fill="rgba(74, 222, 128, 0.15)"
                stroke="var(--game-success)" strokeWidth="2"
                style={{ filter: 'drop-shadow(0 0 20px rgba(74, 222, 128, 0.3))' }}
              />
              <text
                x="300" y="90"
                textAnchor="middle" fill="var(--game-success)"
                fontSize="24" fontWeight="700"
                style={{ pointerEvents: 'none' }}
              >
                {completionMessage}
              </text>
            </motion.g>
          )}
        </AnimatePresence>
      </motion.svg>
    </div>
  );
}
