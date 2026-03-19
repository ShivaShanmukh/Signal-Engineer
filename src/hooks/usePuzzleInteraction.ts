import { useState, useRef, useCallback, useEffect, type Dispatch } from 'react';
import type { LevelData, LevelNode } from '../levels/schema';
import type { PuzzleState } from '../logic/levelEngine';
import type { GameAction } from '../state/gameStore';
import { attemptMove, canDragFrom } from '../logic/levelEngine';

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

  useEffect(() => { setSelectedNode(null); }, [currentLevel]);

  useEffect(() => {
    if (puzzle.isComplete) setSelectedNode(null);
  }, [puzzle.isComplete]);

  const handleConnection = useCallback((fromId: number, toId: number) => {
    if (!levelData) return;
    const result = attemptMove(levelData, puzzle, fromId, toId);

    if (!result.valid) {
      if (result.puzzle !== puzzle) {
        dispatch({ type: 'COMPLETE_CONNECTION', puzzle: result.puzzle });
      }
      if (result.error) {
        setSelectedNode(null);
        dispatch({ type: 'SHOW_ERROR', message: result.error });
        setWrongPathShake(true);
        setTimeout(() => setWrongPathShake(false), 500);
        setTimeout(() => dispatch({ type: 'HIDE_ERROR' }), 2500);
      }
      return;
    }

    dispatch({ type: 'HIDE_ERROR' });
    dispatch({ type: 'COMPLETE_CONNECTION', puzzle: result.puzzle });

    if (result.puzzle.isComplete) {
      setTimeout(() => dispatch({ type: 'LEVEL_COMPLETE' }), 2000);
    }
  }, [levelData, puzzle, dispatch]);

  const handleNodeMouseDown = useCallback((node: LevelNode) => {
    if (puzzle.isComplete || !levelData) return;

    if (selectedNode && node.id !== selectedNode.id) {
      handleConnection(selectedNode.id, node.id);
      setSelectedNode(null);
      return;
    }

    if (selectedNode && node.id === selectedNode.id) {
      setSelectedNode(null);
      return;
    }

    if (canDragFrom(levelData, puzzle.connections, node)) {
      setSelectedNode(node);
      setDragging(true);
      setDragStart(node);
      setDragPosition({ x: node.x, y: node.y });
    }
  }, [puzzle.isComplete, puzzle.connections, levelData, selectedNode, handleConnection]);

  const handleNodeMouseUp = useCallback((node: LevelNode) => {
    if (!dragging || !dragStart) return;

    if (node.id !== dragStart.id) {
      handleConnection(dragStart.id, node.id);
      setSelectedNode(null);
    }
    setDragging(false);
    setDragStart(null);
  }, [dragging, dragStart, handleConnection]);

  const handleSvgMouseMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    if (!dragging || !dragStart || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    setDragPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, [dragging, dragStart]);

  const handleSvgTouchMove = useCallback((e: React.TouchEvent<SVGSVGElement>) => {
    if (!dragging || !dragStart || !svgRef.current) return;
    e.preventDefault();
    const touch = e.touches[0];
    const rect = svgRef.current.getBoundingClientRect();
    setDragPosition({ x: touch.clientX - rect.left, y: touch.clientY - rect.top });
  }, [dragging, dragStart]);

  const handleSvgMouseUp = useCallback(() => {
    if (dragging) {
      setDragging(false);
      setDragStart(null);
    }
  }, [dragging]);

  const handleSvgMouseDown = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedNode(null);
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
