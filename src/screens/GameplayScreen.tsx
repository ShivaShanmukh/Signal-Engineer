import { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, Layers, Lightbulb, RotateCcw } from 'lucide-react';
import { useGameState, useGameDispatch } from '../state/gameStore';
import { getLevelById, TOTAL_LEVELS } from '../levels';
import { getVisibleNodes, getVisibleConnections, switchLayer } from '../logic/layerSwitch';
import { initPuzzle } from '../logic/levelEngine';
import { usePuzzleInteraction } from '../hooks/usePuzzleInteraction';
import { PuzzleRenderer } from '../components/PuzzleRenderer';
import { SuccessOverlay } from '../components/SuccessOverlay';
import { ErrorToast } from '../components/ErrorToast';
import { HintModal } from '../components/HintModal';

export function GameplayScreen() {
  const { currentLevel, puzzle, showHint, error } = useGameState();
  const dispatch = useGameDispatch();
  const levelData = getLevelById(currentLevel);

  const [showOverlay, setShowOverlay] = useState(false);

  const {
    svgRef, selectedNode, dragging, dragStart, dragPosition,
    wrongPathShake, clearSelection, handlers,
  } = usePuzzleInteraction(levelData, puzzle, dispatch, currentLevel);

  useEffect(() => { setShowOverlay(false); }, [currentLevel]);

  useEffect(() => {
    if (puzzle.isComplete) {
      const timer = setTimeout(() => setShowOverlay(true), 1500);
      return () => clearTimeout(timer);
    }
    setShowOverlay(false);
  }, [puzzle.isComplete]);

  const visibleNodes = levelData ? getVisibleNodes(levelData.nodes, puzzle.currentLayer) : [];
  const visibleConnections = getVisibleConnections(puzzle.connections, puzzle.currentLayer);

  const handleReset = useCallback(() => {
    if (levelData) dispatch({ type: 'RESET_LEVEL', puzzle: initPuzzle(levelData) });
    clearSelection();
  }, [levelData, dispatch, clearSelection]);

  const handleSwitchLayer = useCallback(() => {
    dispatch({ type: 'SWITCH_LAYER', puzzle: switchLayer(puzzle) });
  }, [puzzle, dispatch]);

  const handleNextLevel = useCallback(() => {
    if (currentLevel < TOTAL_LEVELS) {
      const next = getLevelById(currentLevel + 1);
      if (next) dispatch({ type: 'NEXT_LEVEL', levelId: next.id, puzzle: initPuzzle(next) });
    } else {
      dispatch({ type: 'GO_TO_LEVEL_SELECT' });
    }
  }, [currentLevel, dispatch]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dispatch({ type: 'HIDE_HINT' });
        dispatch({ type: 'HIDE_ERROR' });
        clearSelection();
      } else if (e.key === 'Enter' && puzzle.isComplete) {
        handleNextLevel();
      } else if (e.key === 'h' && !puzzle.isComplete) {
        dispatch({ type: 'SHOW_HINT' });
      } else if (e.key === 'r' && !puzzle.isComplete) {
        handleReset();
      } else if (e.key === 'l' && !puzzle.isComplete) {
        handleSwitchLayer();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [puzzle.isComplete, handleNextLevel, handleReset, handleSwitchLayer, clearSelection, dispatch]);

  if (!levelData) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: 'var(--game-bg)', color: 'var(--game-text-body)', fontFamily: 'Inter, system-ui, sans-serif' }}
      >
        <div className="text-center">
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>
            Level {currentLevel} not found
          </h2>
          <button
            onClick={() => dispatch({ type: 'GO_TO_LEVEL_SELECT' })}
            className="px-6 py-3 rounded-xl"
            style={{ backgroundColor: 'var(--game-primary)', color: 'white', fontSize: '1rem', fontWeight: 600 }}
          >
            Back to Levels
          </button>
        </div>
      </div>
    );
  }

  const layerHex = puzzle.currentLayer === 2 ? '#9B8CFF' : '#4DA6FF';

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--game-bg)', fontFamily: 'Inter, system-ui, sans-serif' }}
    >
      {showOverlay && (
        <SuccessOverlay
          levelTitle={levelData.title}
          currentLevel={currentLevel}
          totalLevels={TOTAL_LEVELS}
          isLastLevel={currentLevel >= TOTAL_LEVELS}
          onNextLevel={handleNextLevel}
          onReplay={handleReset}
        />
      )}

      <ErrorToast
        show={error !== null}
        message={error ?? ''}
        onDismiss={() => dispatch({ type: 'HIDE_ERROR' })}
      />
      <HintModal
        show={showHint}
        hintText={levelData.hint}
        onDismiss={() => dispatch({ type: 'HIDE_HINT' })}
      />

      <header
        className="px-6 py-4"
        style={{
          backgroundColor: 'rgba(11, 15, 26, 0.8)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(77, 166, 255, 0.1)',
        }}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button
            onClick={() => dispatch({ type: 'GO_TO_LEVEL_SELECT' })}
            className="p-2 rounded-lg"
            style={{ color: 'var(--game-text-muted)' }}
            aria-label="Back to levels"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="text-center">
            <h1 style={{ color: 'var(--game-text-body)', fontSize: '1rem', fontWeight: 600 }}>
              {levelData.title}
            </h1>
            <p style={{ color: 'var(--game-text-dim)', fontSize: '0.6875rem', marginTop: '2px' }}>
              Level {currentLevel} of {TOTAL_LEVELS}
            </p>
          </div>

          <div className="flex items-center gap-1.5" role="progressbar" aria-label={`Level ${currentLevel} of ${TOTAL_LEVELS}`}>
            {Array.from({ length: TOTAL_LEVELS }, (_, i) => (
              <div
                key={i}
                className="rounded-full"
                style={{
                  width: i === currentLevel - 1 ? '10px' : '6px',
                  height: i === currentLevel - 1 ? '10px' : '6px',
                  backgroundColor:
                    i < currentLevel - 1 ? 'var(--game-success)'
                    : i === currentLevel - 1 ? layerHex
                    : 'rgba(148, 163, 184, 0.3)',
                  boxShadow: i === currentLevel - 1 ? `0 0 8px ${layerHex}` : 'none',
                }}
              />
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-8" role="main">
        <div
          className="mb-6 px-6 py-3 rounded-lg"
          style={{
            backgroundColor: 'rgba(77, 166, 255, 0.15)',
            border: '1px solid rgba(77, 166, 255, 0.3)',
          }}
        >
          <p style={{ color: 'var(--game-text-body)', fontSize: '1.125rem', fontWeight: 600, textAlign: 'center' }}>
            {levelData.instruction}
          </p>
        </div>

        <div className="relative w-full max-w-3xl" style={{ minHeight: '550px' }}>
          <PuzzleRenderer
            nodes={visibleNodes}
            connections={visibleConnections}
            isComplete={puzzle.isComplete}
            currentLayer={puzzle.currentLayer}
            dragging={dragging}
            dragStart={dragStart}
            selectedNode={selectedNode}
            dragPosition={dragPosition}
            wrongPathShake={wrongPathShake}
            completionMessage="Signal Restored"
            onNodeMouseDown={handlers.onNodeMouseDown}
            onNodeMouseUp={handlers.onNodeMouseUp}
            onSvgMouseMove={handlers.onSvgMouseMove}
            onSvgMouseUp={handlers.onSvgMouseUp}
            onSvgMouseDown={handlers.onSvgMouseDown}
            onSvgTouchMove={handlers.onSvgTouchMove}
            svgRef={svgRef}
          />
        </div>
      </main>

      <footer
        className="px-6 py-4"
        style={{
          backgroundColor: 'rgba(11, 15, 26, 0.8)',
          backdropFilter: 'blur(10px)',
          borderTop: '1px solid rgba(77, 166, 255, 0.1)',
        }}
      >
        <div
          className="max-w-5xl mx-auto flex gap-3 justify-center"
          style={{
            opacity: puzzle.isComplete ? 0.3 : 1,
            pointerEvents: puzzle.isComplete ? 'none' : 'auto',
            transition: 'opacity 0.4s ease',
          }}
        >
          {levelData.rules.requiresLayerSwitch && (
            <button
              onClick={handleSwitchLayer}
              className="px-6 py-3 rounded-xl flex items-center gap-2.5"
              style={{
                backgroundColor: layerHex,
                color: 'white',
                fontSize: '0.9375rem',
                fontWeight: 600,
                boxShadow: `0 0 20px ${layerHex}60`,
              }}
              aria-label="Switch layer"
            >
              <Layers className="w-5 h-5" />
              <span>Switch Layer</span>
              <span className="px-1.5 py-0.5 rounded text-xs" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}>L</span>
            </button>
          )}

          <button
            onClick={() => dispatch({ type: 'SHOW_HINT' })}
            className="px-5 py-3 rounded-xl flex items-center gap-2"
            style={{ border: '1px solid rgba(148, 163, 184, 0.3)', color: 'var(--game-text-muted)', fontSize: '0.9375rem', fontWeight: 500 }}
            aria-label="Show hint"
          >
            <Lightbulb className="w-5 h-5" />
            <span>Hint</span>
            <span className="text-xs" style={{ opacity: 0.5 }}>H</span>
          </button>

          <button
            onClick={handleReset}
            className="px-5 py-3 rounded-xl flex items-center gap-2"
            style={{ border: '1px solid rgba(148, 163, 184, 0.3)', color: 'var(--game-text-muted)', fontSize: '0.9375rem', fontWeight: 500 }}
            aria-label="Reset puzzle"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Reset</span>
            <span className="text-xs" style={{ opacity: 0.5 }}>R</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
