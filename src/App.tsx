import { useEffect, useState } from 'react';
import { useGameEngine } from './useGameEngine';
import { MapRenderer } from './components/MapRenderer';
import { Sidebar } from './components/Sidebar';
import { MerchantOverlay } from './components/Merchant';
import { DialogUI } from './components/DialogUI';
import { LEVELS } from './data';
import { Skull, Save } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const { gameState, useItem, closeMerchant, buyItem, sellItem, advanceDialog, resetGame, upgradeSkill, craftItem, damageNumbers, screenShake, clearBossArrival } = useGameEngine();
  const [showSaveToast, setShowSaveToast] = useState(false);

  useEffect(() => {
     if (gameState.bossArrival) {
         const t = setTimeout(() => {
             clearBossArrival();
         }, 3000);
         return () => clearTimeout(t);
     }
  }, [gameState.bossArrival, clearBossArrival]);

  useEffect(() => {
     if (gameState.status !== 'GAME_OVER' && gameState.status !== 'VICTORY') {
         setShowSaveToast(true);
         const t = setTimeout(() => setShowSaveToast(false), 1500);
         return () => clearTimeout(t);
     }
  }, [gameState.player.x, gameState.player.y, gameState.player.hp, gameState.player.level, gameState.currentLevelIndex]);


  return (
    <div className={`w-full h-screen text-[#e0d2b4] flex overflow-hidden font-serif selection:bg-[#b89a5e]/30 ${screenShake ? 'animate-shake' : ''}`} style={{ backgroundImage: 'radial-gradient(circle at center, #1a1a15 0%, #0d0d0b 100%)' }}>
      {/* Sidebar UI */}
      <Sidebar gameState={gameState} onUseItem={useItem} onReset={resetGame} onUpgradeSkill={upgradeSkill} onCraftItem={craftItem} />

      {/* Main Game Screen */}
      <div className="flex-1 relative flex flex-col p-4 pl-0">
          <div className="flex-1 bg-[#12110c] border-2 border-[#b89a5e] rounded-lg relative overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)]">
              {gameState.status === 'PLAYING' || gameState.status === 'MERCHANT' || gameState.status === 'DIALOG' ? (
                  <MapRenderer gameState={gameState} damageNumbers={damageNumbers} />
              ) : null}

              <AnimatePresence>
                {/* Dialog Overlay */}
                {gameState.status === 'DIALOG' && gameState.activeDialog && (
                    <motion.div
                        key="dialog"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.2 }}
                        className="absolute inset-0 z-[200] bg-black/60"
                    >
                      <DialogUI 
                          dialog={gameState.activeDialog} 
                          onNext={advanceDialog} 
                      />
                    </motion.div>
                )}

                {/* Merchant Overlay */}
                {gameState.status === 'MERCHANT' && (
                    <motion.div
                        key="merchant"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute inset-0 z-[200] bg-black/60 pointer-events-none flex items-center justify-center p-8"
                    >
                      <MerchantOverlay 
                          gameState={gameState} 
                          onClose={closeMerchant} 
                          onBuy={buyItem} 
                          onSell={sellItem} 
                      />
                    </motion.div>
                )}


                {/* Boss Arrival Cinematic */}
                {gameState.bossArrival && (
                    <motion.div
                        key="bossArrival"
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 z-[300] bg-black/80 flex flex-col items-center justify-center pointer-events-none overflow-hidden"
                    >
                        <motion.div 
                            className="absolute inset-0 bg-red-900 mix-blend-overlay opacity-30"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 0.5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                        <motion.div 
                            initial={{ scale: 0.8, y: 50, filter: 'blur(10px)' }}
                            animate={{ scale: 1, y: 0, filter: 'blur(0px)' }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-center"
                        >
                            <h2 className="text-sm tracking-[0.5em] text-red-500 font-bold uppercase mb-2">Обнаружен Противник</h2>
                            <h1 className="text-7xl font-black text-red-50 mb-6 drop-shadow-[0_0_15px_rgba(220,38,38,0.8)]" style={{ textShadow: "4px 4px 0px #7f1d1d" }}>
                                {gameState.bossArrival.name}
                            </h1>
                            <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent shadow-[0_0_10px_rgba(220,38,38,1)]"></div>
                        </motion.div>
                    </motion.div>
                )}

                {/* Game Over Screen */}
                {gameState.status === 'GAME_OVER' && (
                    <motion.div 
                        key="gameover"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-red-950/90 backdrop-blur-md"
                    >
                        <Skull size={64} className="text-red-500 mb-6 drop-shadow-[0_0_20px_rgba(239,68,68,0.8)] animate-pulse" />
                        <h1 className="text-5xl font-black tracking-widest text-[#e0d2b4] mb-2 shadow-red-900 drop-shadow-md">ВЫ ПОГИБЛИ</h1>
                        <p className="text-red-200 text-lg mb-8">Ваш путь окончен на уровне: {LEVELS[gameState.currentLevelIndex].name}</p>
                        <button onClick={resetGame} className="px-8 py-3 bg-red-900 border-2 border-red-500 hover:bg-red-800 text-[#e0d2b4] font-bold rounded shadow-lg transition-all">
                            НАЧАТЬ ЗАНОВО
                        </button>
                    </motion.div>
                )}

                {/* Victory Screen */}
                {gameState.status === 'VICTORY' && (
                    <motion.div 
                        key="victory"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#1a1812]/90 backdrop-blur-md"
                    >
                        <h1 className="text-6xl font-black tracking-widest text-[#b89a5e] mb-2 drop-shadow-[0_0_30px_rgba(184,154,94,0.8)] border-b border-[#b89a5e] pb-4">ПОБЕДА</h1>
                        <p className="text-[#f5e1b8] text-xl mb-8 mt-4">Рыцарь одолел всех врагов и спас королевство.</p>
                        <button onClick={resetGame} className="px-8 py-3 bg-[#b89a5e] hover:bg-[#a68a52] text-black border border-[#4a3f28] font-bold rounded shadow-lg transition-all">
                            ИГРАТЬ СНОВА
                        </button>
                    </motion.div>
                )}
              </AnimatePresence>
          </div>
          
          <div className="h-6 mt-2 flex justify-between items-center px-4 w-full text-[#b89a5e] text-[10px] tracking-widest uppercase opacity-70">
             <div className="w-32">
                 <AnimatePresence>
                    {showSaveToast && (
                        <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            className="flex items-center gap-1.5 text-[#b89a5e]/80"
                        >
                            <Save size={12} className="opacity-70" />
                            <span>Сохранение...</span>
                        </motion.div>
                    )}
                 </AnimatePresence>
             </div>
             <div>Управление: WASD или Стрелки</div>
             <div className="w-32"></div>
          </div>
      </div>
    </div>
  );
}
