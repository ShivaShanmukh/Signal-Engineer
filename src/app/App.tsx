import { AnimatePresence, motion } from 'motion/react';
import { GameProvider, useGameState } from '../state/gameStore';
import { StartScreen } from '../screens/StartScreen';
import { LevelSelectScreen } from '../screens/LevelSelectScreen';
import { GameplayScreen } from '../screens/GameplayScreen';

function ScreenRouter() {
  const { currentScreen } = useGameState();

  return (
    <AnimatePresence mode="wait">
      {currentScreen === 'start' && (
        <motion.div
          key="start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <StartScreen />
        </motion.div>
      )}
      {currentScreen === 'levelSelect' && (
        <motion.div
          key="levelSelect"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <LevelSelectScreen />
        </motion.div>
      )}
      {currentScreen === 'gameplay' && (
        <motion.div
          key="gameplay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <GameplayScreen />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <GameProvider>
      <ScreenRouter />
    </GameProvider>
  );
}
