import { useState, useRef, useCallback, useEffect, type Dispatch } from 'react';
import type { LevelData, LevelNode } from '../levels/schema';
import type { PuzzleState } from '../logic/levelEngine';
import type { GameAction } from '../state/gameStore';
import { attemptMove, canDragFrom } from '../logic/levelEngine';

/**
 * Tap-first interaction hook.
 *
 * Primary flow (tap-tap chain):
 *   1. Tap a node → it becomes selected (ring visual)
 *   2. Tap another node → attempt connection
 *   3. On success the TARGET becomes the new selection so you can
 *      keep tapping forward through the path without re-selecting.
 *   4. Tap the same selected node again → deselect.
 *
 * Secondary flow (drag — desktop or optional):
 *   Mousedown + move triggers the drag line; mouseup on a target
 *   node attempts the connection.
 */
export function usePuzzleInteraction(
  levelData: LevelData | undefined,
  puzzle: PuzzleState,
  dispatch: Dispatch<GameAction>,
  currentLevel: number,
) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState<LevelNode | null>(null);
  const [dragPosition, setDragPosition] = useState({ x: 0, y: 0 });
  const [selectedNode, setSelectedNode] = useState<LevelNode | null>(null);
  const [wrongPathShake, setWrongPathShake] = useState(false);

  // Track whether the pointer moved after down — used to distinguish tap vs drag
  const movedSinceDown = useRef(false);
  const downTimestamp = useRef(0);

  useEffect(() => { setSelectedNode(null); }, [currentLevel]);

  useEffect(() => {
    if (puzzle.isComplete) setSelectedNode(null);
  }, [puzzle.isComplete]);

  // ---------- connection attempt ----------
  const handleConnection = useCallback((fromId: number, toId: number, targetNode: LevelNode) => {
    if (!levelData) return;
    const result = attemptMove(levelData, puzzle, fromId, toId);

    if (!result.valid) {
      if (result.puzzle !== puzzle) {
        dispatch({ type: 'COMPLETE_CONNECTION', puzzle: result.puzzle });
      }
      if (result.error) {
        // On error clear selection
        setSelectedNode(null);
        dispatch({ type: 'SHOW_ERROR', message: result.error });
        setWrongPathShake(true);
        setTimeout(() => setWrongPathShake(false), 500);
        setTimeout(() => dispatch({ type: 'HIDE_ERROR' }), 2500);
      } else {
        // Silent fail (no valid connection) — keep selection so user can try another node
      }
      return;
    }

    dispatch({ type: 'HIDE_ERROR' });
    dispatch({ type: 'COMPLETE_CONNECTION', puzzle: result.puzzle });

    if (result.puzzle.isComplete) {
      setSelectedNode(null);
      setTimeout(() => dispatch({ type: 'LEVEL_COMPLETE' }), 2000);
    } else {
      // *** Auto-chain: select the target node so the user can keep tapping forward ***
      setSelectedNode(targetNode);
    }
  }, [levelData, puzzle, dispatch]);

  // ---------- node pointer down ----------
  const handleNodeMouseDown = useCallback((node: LevelNode) => {
    if (puzzle.isComplete || !levelData) return;
    movedSinceDown.current = false;
    downTimestamp.current = Date.now();

    // If there's already a selected node and we tap a DIFFERENT node → connect
    if (selectedNode && node.id !== selectedNode.id) {
      handleConnection(selectedNode.id, node.id, node);
      // Stop — don't start a drag
      return;
    }

    // Tapping the same node again → deselect
    if (selectedNode && node.id === selectedNode.id) {
      setSelectedNode(null);
      return;
    }

    // First tap on a new node → select immediately + prepare drag fallback
    if (canDragFrom(levelData, puzzle.connections, node)) {
      setSelectedNode(node);
      // Prepare drag state (won't show until pointer moves)
      setDragStart(node);
      setDragPosition({ x: node.x, y: node.y });
    }
  }, [puzzle.isComplete, puzzle.connections, levelData, selectedNode, handleConnection]);

  // ---------- node pointer up (drag end on node) ----------
  const handleNodeMouseUp = useCallback((node: LevelNode) => {
    if (!dragging || !dragStart) return;

    if (node.id !== dragStart.id) {
      handleConnection(dragStart.id, node.id, node);
    }
    setDragging(false);
    setDragStart(null);
  }, [dragging, dragStart, handleConnection]);

  // ---------- SVG pointer move → activate drag only after movement ----------
  const getSvgPoint = useCallback((clientX: number, clientY: number) => {
    if (!svgRef.current) return null;
    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    // Read the live viewBox so coordinates match the dynamic bounds
    const vb = svg.viewBox.baseVal;
    const vbWidth = vb.width || 600;
    const vbHeight = vb.height || 500;
    const scaleX = vbWidth / rect.width;
    const scaleY = vbHeight / rect.height;
    return {
      x: (clientX - rect.left) * scaleX + vb.x,
      y: (clientY - rect.top) * scaleY + vb.y,
    };
  }, []);

  const handleSvgMouseMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    if (!dragStart || !svgRef.current) return;
    movedSinceDown.current = true;

    // Activate drag mode on first movement
    if (!dragging) setDragging(true);

    const pt = getSvgPoint(e.clientX, e.clientY);
    if (pt) setDragPosition(pt);
  }, [dragging, dragStart, getSvgPoint]);

  const handleSvgTouchMove = useCallback((e: React.TouchEvent<SVGSVGElement>) => {
    if (!dragStart || !svgRef.current) return;
    e.preventDefault();
    movedSinceDown.current = true;

    if (!dragging) setDragging(true);

    const touch = e.touches[0];
    const pt = getSvgPoint(touch.clientX, touch.clientY);
    if (pt) setDragPosition(pt);
  }, [dragging, dragStart, getSvgPoint]);

  // ---------- SVG pointer up (drag released on empty space) ----------
  const handleSvgMouseUp = useCallback(() => {
    if (dragging) {
      setDragging(false);
      setDragStart(null);
      // If the drag ended on empty space (not a node), keep selection
    } else if (dragStart) {
      // Pointer was down on a node but never moved — it's a tap, already handled in mouseDown
      setDragStart(null);
    }
  }, [dragging, dragStart]);

  // ---------- SVG pointer down on empty space → deselect ----------
  const handleSvgMouseDown = useCallback(() => {
    // Only deselect if tapping empty space (node handler stops propagation)
    setSelectedNode(null);
    setDragStart(null);
    setDragging(false);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedNode(null);
    setDragStart(null);
    setDragging(false);
  }, []);

  return {
    svgRef,
    selectedNode,
    dragging,
    dragStart,
    dragPosition,
    wrongPathShake,
    clearSelection,
    handlers: {
      onNodeMouseDown: handleNodeMouseDown,
      onNodeMouseUp: handleNodeMouseUp,
      onSvgMouseMove: handleSvgMouseMove,
      onSvgTouchMove: handleSvgTouchMove,
      onSvgMouseUp: handleSvgMouseUp,
      onSvgMouseDown: handleSvgMouseDown,
    },
  };
}
