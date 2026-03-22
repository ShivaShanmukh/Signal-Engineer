import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { LevelNode, LevelConnection } from '../levels/schema';

const VIEW_BOX_PADDING = 50;

export function computeViewBox(nodes: LevelNode[]) {
  if (nodes.length === 0) {
    return { minX: 0, minY: 0, width: 600, height: 500 };
  }
  const xs = nodes.map(n => n.x);
  const ys = nodes.map(n => n.y);
  const rawMinX = Math.min(...xs);
  const rawMaxX = Math.max(...xs);
  const rawMinY = Math.min(...ys);
  const rawMaxY = Math.max(...ys);
  const minX = rawMinX - VIEW_BOX_PADDING;
  const minY = rawMinY - VIEW_BOX_PADDING;
  const width = Math.max(rawMaxX - rawMinX + VIEW_BOX_PADDING * 2, 100);
  const height = Math.max(rawMaxY - rawMinY + VIEW_BOX_PADDING * 2, 100);
  return { minX, minY, width, height };
}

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

const SIGNAL_COLORS: Record<string, string> = {
  blue: '#4DA6FF',
  orange: '#FF9F43',
  green: '#4ADE80',
  red: '#EF4444',
};

function getNodeColor(node: LevelNode, isComplete: boolean) {
  if (isComplete) return 'var(--game-success)';
  if (node.fake) return 'rgba(148, 163, 184, 0.35)';
  if (node.signalColor && SIGNAL_COLORS[node.signalColor]) return SIGNAL_COLORS[node.signalColor];
  if (node.type === 'start') return 'var(--game-success)';
  if (node.type === 'end') return 'var(--game-accent)';
  return 'var(--game-primary)';
}

function getNodeRadius(node: LevelNode) {
  if (node.type === 'start' || node.type === 'end') return 30;
  return 24;
}

function getConnectionColor(conn: LevelConnection, isComplete: boolean) {
  if (isComplete) return 'var(--game-success)';
  if (conn.fake) return 'rgba(148, 163, 184, 0.2)';
  if (conn.blocked) return conn.active ? 'var(--game-error)' : 'rgba(239, 68, 68, 0.15)';
  if (conn.signalColor && SIGNAL_COLORS[conn.signalColor]) return SIGNAL_COLORS[conn.signalColor];
  return 'var(--game-primary)';
}

function getInactiveConnectionColor(conn: LevelConnection) {
  if (conn.fake) return 'rgba(148, 163, 184, 0.15)';
  if (conn.blocked) return 'rgba(239, 68, 68, 0.15)';
  if (conn.signalColor && SIGNAL_COLORS[conn.signalColor]) {
    // Dimmed version of signal color
    return SIGNAL_COLORS[conn.signalColor] + '33';
  }
  return 'rgba(77, 166, 255, 0.2)';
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

  const vb = useMemo(() => computeViewBox(nodes), [nodes]);
  const viewBoxStr = `${vb.minX} ${vb.minY} ${vb.width} ${vb.height}`;
  const centerX = vb.minX + vb.width / 2;
  const centerY = vb.minY + vb.height * 0.15;

  return (
    <div
      className="w-full h-full flex items-center justify-center"
      onMouseUp={onSvgMouseUp}
      onTouchEnd={onSvgMouseUp}
      style={{ userSelect: 'none', touchAction: 'none' }}
    >
      <motion.svg
        ref={svgRef}
        viewBox={viewBoxStr}
        preserveAspectRatio="xMidYMid meet"
        style={{ width: '100%', height: '100%', overflow: 'visible' }}
        onMouseDown={onSvgMouseDown}
        onMouseMove={onSvgMouseMove}
        onMouseUp={onSvgMouseUp}
        onTouchStart={onSvgMouseDown}
        onTouchMove={onSvgTouchMove}
        onTouchEnd={onSvgMouseUp}
        animate={wrongPathShake ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        {/* Arrow marker definitions for directional connections */}
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="8"
            refX="10"
            refY="4"
            orient="auto"
          >
            <path d="M0,0 L10,4 L0,8 Z" fill="var(--game-primary)" opacity="0.6" />
          </marker>
          <marker
            id="arrowhead-active"
            markerWidth="10"
            markerHeight="8"
            refX="10"
            refY="4"
            orient="auto"
          >
            <path d="M0,0 L10,4 L0,8 Z" fill="var(--game-primary)" opacity="0.9" />
          </marker>
          <marker
            id="arrowhead-success"
            markerWidth="10"
            markerHeight="8"
            refX="10"
            refY="4"
            orient="auto"
          >
            <path d="M0,0 L10,4 L0,8 Z" fill="var(--game-success)" opacity="0.9" />
          </marker>
          {/* Signal color arrow markers */}
          {Object.entries(SIGNAL_COLORS).map(([name, color]) => (
            <marker
              key={`arrow-${name}`}
              id={`arrowhead-${name}`}
              markerWidth="10"
              markerHeight="8"
              refX="10"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L10,4 L0,8 Z" fill={color} opacity="0.7" />
            </marker>
          ))}
        </defs>

        {/* Inactive connections */}
        {inactiveConnections.map((conn, idx) => {
          const fromNode = nodes.find(n => n.id === conn.from);
          const toNode = nodes.find(n => n.id === conn.to);
          if (!fromNode || !toNode) return null;

          const markerEnd = conn.directional
            ? conn.signalColor ? `url(#arrowhead-${conn.signalColor})` : 'url(#arrowhead)'
            : undefined;

          return (
            <line
              key={`inactive-${conn.from}-${conn.to}-${idx}`}
              x1={fromNode.x}
              y1={fromNode.y}
              x2={toNode.x}
              y2={toNode.y}
              stroke={getInactiveConnectionColor(conn)}
              strokeWidth="2"
              strokeDasharray={conn.fake ? '3 6' : '6 4'}
              strokeLinecap="round"
              markerEnd={markerEnd}
            />
          );
        })}

        {/* Active connections */}
        {activeConnections.map((conn, idx) => {
          const fromNode = nodes.find(n => n.id === conn.from);
          const toNode = nodes.find(n => n.id === conn.to);
          if (!fromNode || !toNode) return null;

          const connColor = getConnectionColor(conn, isComplete);
          const markerEnd = conn.directional
            ? isComplete ? 'url(#arrowhead-success)' : conn.signalColor ? `url(#arrowhead-${conn.signalColor})` : 'url(#arrowhead-active)'
            : undefined;

          return (
            <g key={`conn-${conn.from}-${conn.to}-${idx}`}>
              <motion.line
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                stroke={connColor}
                strokeWidth={conn.fake ? '2' : '3'}
                strokeLinecap="round"
                strokeDasharray={conn.fake ? '3 6' : undefined}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: conn.fake ? 0.4 : 0.8 }}
                transition={{ duration: 0.5 }}
                markerEnd={markerEnd}
              />
              {isComplete && !conn.blocked && !conn.fake && (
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

        {/* Drag line */}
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

        {/* Nodes */}
        {nodes.map(node => {
          const color = getNodeColor(node, isComplete);
          const radius = getNodeRadius(node);
          const isDraggable = !isComplete;
          const isSelected = selectedNode?.id === node.id && !dragging;
          const isFake = node.fake;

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
              {/* Invisible larger touch target */}
              <circle
                cx={node.x}
                cy={node.y}
                r={radius + 18}
                fill="transparent"
              />

              {/* Glow */}
              <circle
                cx={node.x}
                cy={node.y}
                r={radius + 8}
                fill={color}
                opacity={isFake ? 0.08 : 0.2}
                style={{ filter: 'blur(8px)' }}
              />

              {/* Selection ring */}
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

              {/* Node circle */}
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={radius}
                fill={color}
                stroke="white"
                strokeWidth={isFake ? 1 : 2}
                strokeDasharray={isFake ? '4 3' : undefined}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                whileTap={isDraggable ? { scale: 1.15 } : {}}
                style={{
                  filter: isFake ? 'none' : `drop-shadow(0 0 12px ${color})`,
                  opacity: isFake ? 0.5 : 1,
                }}
              />

              {/* Label */}
              <text
                x={node.x}
                y={node.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="white"
                fontSize="14"
                fontWeight="600"
                style={{ pointerEvents: 'none', opacity: isFake ? 0.5 : 1 }}
              >
                {node.label}
              </text>
            </g>
          );
        })}

        {/* Completion message */}
        <AnimatePresence>
          {isComplete && completionMessage && (
            <motion.g
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <rect
                x={centerX - 150} y={centerY - 40} width="300" height="80" rx="12"
                fill="rgba(74, 222, 128, 0.15)"
                stroke="var(--game-success)" strokeWidth="2"
                style={{ filter: 'drop-shadow(0 0 20px rgba(74, 222, 128, 0.3))' }}
              />
              <text
                x={centerX} y={centerY}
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
