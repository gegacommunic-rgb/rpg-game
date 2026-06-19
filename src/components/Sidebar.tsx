import { useState } from 'react';
import { GameState, Item } from '../types';
import { Shield, Sword, Heart, Coins, Backpack, Activity, ArrowUpCircle, ScrollText, Zap, HardHat, Shirt, BookOpen, FlaskConical, Gem, Hammer, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MONSTERS, CRAFTING_RECIPES } from '../data';

interface SidebarProps {
  gameState: GameState;
  onUseItem: (index: number) => void;
  onReset: () => void;
  onUpgradeSkill: (type: 'damageBonus' | 'critChance' | 'dodgeChance') => void;
  onCraftItem: (recipeId: string) => void;
}

export function Sidebar({ gameState, onUseItem, onReset, onUpgradeSkill, onCraftItem }: SidebarProps) {
  const { player, logs, quests } = gameState;
  const [activeTab, setActiveTab] = useState<'inventory' | 'quests' | 'skills' | 'craft' | 'codex'>('inventory');

  const totalAtk = player.attack + (player.equipment?.weapon?.attackBonus || 0);
  const totalDef = player.defense + (player.equipment?.head?.defenseBonus || 0) + (player.equipment?.chest?.defenseBonus || 0);

  return (
    <div className="w-80 h-full bg-[#12110c] text-[#e0d2b4] border-r border-[#3a311c] flex flex-col font-serif z-10 shadow-[10px_0_30px_rgba(0,0,0,0.8)] relative">
      <div className="absolute inset-0 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mask-image:linear-gradient(to_bottom,white,transparent)"></div>
      
      {/* Player Card */}
      <div className="pt-6 pb-4 px-6 border-b border-[#3a311c] bg-gradient-to-b from-[#1a1812] to-[#12110c] flex flex-col items-center relative gap-2">
         <div className="flex flex-col items-center z-10">
            <div className="text-[11px] text-[#b89a5e] font-bold uppercase tracking-widest flex items-center gap-1 opacity-80 mb-1">
               <ArrowUpCircle size={12} strokeWidth={2} /> Уровень {player.level}
            </div>
            <h2 className="text-3xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-[#f5e1b8] to-[#b89a5e] mb-1">{player.name}</h2>
         </div>
         
         {/* Experience Bar */}
         <div className="w-full mt-4 flex flex-col gap-1 z-10">
             <div className="flex justify-between text-[9px] uppercase tracking-widest text-[#a39476] font-bold">
                 <span>Опыт</span>
                 <span>{player.xp} / {player.maxXp}</span>
             </div>
             <div className="w-full h-1.5 bg-[#0a0907] rounded-full overflow-hidden border border-[#2a261d]">
                 <div className="h-full bg-gradient-to-r from-[#4f46e5] to-[#3b82f6] shadow-[0_0_10px_rgba(59,130,246,0.8)] transition-all duration-500" style={{ width: `${(player.xp / player.maxXp) * 100}%` }}></div>
             </div>
         </div>
      </div>

      {/* Stats */}
      <div className="px-6 py-5 grid grid-cols-2 gap-x-4 gap-y-4 border-b border-[#3a311c] bg-gradient-to-b from-[#12110c] to-[#0d0c08] relative z-10">
          <div className="flex flex-col gap-1">
              <div className="flex justify-between text-[9px] uppercase tracking-widest text-[#a39476] mb-0.5">
                  <span className="flex items-center gap-1"><Heart size={10} className="text-red-500"/> Health</span>
              </div>
              <div className="text-xl font-bold text-[#f5e1b8]">{player.hp} <span className="text-xs text-[#a39476] font-normal">/ {player.maxHp}</span></div>
          </div>
          <div className="flex flex-col gap-1 text-right items-end">
              <div className="flex justify-between text-[9px] uppercase tracking-widest text-[#a39476] mb-0.5">
                  <span className="flex items-center gap-1">Stamina <Activity size={10} className="text-green-500"/></span>
              </div>
              <div className="text-xl font-bold text-[#f5e1b8]">100 <span className="text-xs text-[#a39476] font-normal">/ 100</span></div>
          </div>
          
          <div className="col-span-2 h-[1px] bg-gradient-to-r from-transparent via-[#3a311c] to-transparent my-1"></div>

          <div className="flex items-center gap-2 text-sm">
              <div className="w-6 h-6 rounded bg-[#1a1812] border border-[#2a261d] flex items-center justify-center">
                  <Sword size={12} className="text-[#a39476]" />
              </div>
              <div className="flex flex-col">
                  <span className="text-[9px] uppercase text-[#a39476] tracking-widest">Атака</span>
                  <span className="text-[#f5e1b8] font-bold">{totalAtk}</span>
              </div>
          </div>
          <div className="flex items-center gap-2 text-sm justify-end text-right">
              <div className="flex flex-col">
                  <span className="text-[9px] uppercase text-[#a39476] tracking-widest">Броня</span>
                  <span className="text-[#f5e1b8] font-bold">{totalDef}</span>
              </div>
              <div className="w-6 h-6 rounded bg-[#1a1812] border border-[#2a261d] flex items-center justify-center">
                  <Shield size={12} className="text-[#a39476]" />
              </div>
          </div>
          <div className="flex items-center justify-center gap-2 col-span-2 text-[#ebb852] font-bold mt-2 pt-3 border-t border-[#3a311c]/30">
              <Coins size={14} className="opacity-80" />
              <span className="tracking-wider">{player.gold} <span className="text-[#a39476] text-xs uppercase ml-1">Золота</span></span>
          </div>
      </div>

      {/* Equipment */}
      <div className="px-6 py-5 border-b border-[#3a311c] bg-[#12110c] relative z-10">
        <h3 className="text-[10px] tracking-widest font-black uppercase text-[#a39476] mb-3">Экипировка</h3>
        <div className="space-y-2">
            <div className="flex items-center justify-between p-2.5 bg-gradient-to-r from-[#1a1812] to-[#12110c] rounded border border-[#2a261d] hover:border-[#52442b] transition-colors relative group">
                <div className="flex items-center gap-3">
                   <div className="w-9 h-9 rounded bg-[#12110c] border border-[#2a261d] flex items-center justify-center text-[#b89a5e] shadow-inner group-hover:bg-[#1a1812] transition-colors">
                       <HardHat size={16} strokeWidth={1.5} />
                   </div>
                   <div className="flex flex-col justify-center">
                      <div className="text-[9px] text-[#a39476] uppercase tracking-widest mb-0.5">Голова</div>
                      <div className="text-xs text-[#f5e1b8] font-medium leading-none">{player.equipment?.head ? player.equipment.head.name : 'Нет'}</div>
                   </div>
                </div>
                {(player.equipment?.head?.defenseBonus || player.equipment?.head?.hpBonus) && (
                    <div className="text-[9px] text-emerald-400/90 font-bold text-right leading-tight tracking-wider">
                        {player.equipment?.head?.defenseBonus ? `+${player.equipment.head.defenseBonus} DEF\n` : ''}
                        {player.equipment?.head?.hpBonus ? `+${player.equipment.head.hpBonus} HP` : ''}
                    </div>
                )}
            </div>
            <div className="flex items-center justify-between p-2.5 bg-gradient-to-r from-[#1a1812] to-[#12110c] rounded border border-[#2a261d] hover:border-[#52442b] transition-colors relative group">
                <div className="flex items-center gap-3">
                   <div className="w-9 h-9 rounded bg-[#12110c] border border-[#2a261d] flex items-center justify-center text-[#b89a5e] shadow-inner group-hover:bg-[#1a1812] transition-colors">
                       <Shirt size={16} strokeWidth={1.5} />
                   </div>
                   <div className="flex flex-col justify-center">
                      <div className="text-[9px] text-[#a39476] uppercase tracking-widest mb-0.5">Доспех</div>
                      <div className="text-xs text-[#f5e1b8] font-medium leading-none">{player.equipment?.chest ? player.equipment.chest.name : 'Нет'}</div>
                   </div>
                </div>
                {player.equipment?.chest?.defenseBonus && (
                    <div className="text-[9px] text-emerald-400/90 font-bold text-right leading-tight tracking-wider">
                        +{player.equipment.chest.defenseBonus} DEF
                    </div>
                )}
            </div>
            <div className="flex items-center justify-between p-2.5 bg-gradient-to-r from-[#1a1812] to-[#12110c] rounded border border-[#2a261d] hover:border-[#52442b] transition-colors relative group">
                <div className="flex items-center gap-3">
                   <div className="w-9 h-9 rounded bg-[#12110c] border border-[#2a261d] flex items-center justify-center text-[#b89a5e] shadow-inner group-hover:bg-[#1a1812] transition-colors">
                       <Sword size={16} strokeWidth={1.5} />
                   </div>
                   <div className="flex flex-col justify-center">
                      <div className="text-[9px] text-[#a39476] uppercase tracking-widest mb-0.5">Оружие</div>
                      <div className="text-xs text-[#f5e1b8] font-medium leading-none">{player.equipment?.weapon ? player.equipment.weapon.name : 'Нет'}</div>
                   </div>
                </div>
                {player.equipment?.weapon?.attackBonus && (
                    <div className="text-[9px] text-emerald-400/90 font-bold text-right leading-tight tracking-wider">
                        +{player.equipment.weapon.attackBonus} ATK
                    </div>
                )}
            </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap px-2 pt-2 bg-[#12110c] relative z-10 border-b border-[#2a261d] gap-1">
          <button 
             onClick={() => setActiveTab('inventory')}
             className={`flex-1 min-w-max py-2 px-1 lg:py-3 lg:px-2 text-[8px] lg:text-[9px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-all outline-none ${activeTab === 'inventory' ? 'text-[#b89a5e] border-b-2 border-[#b89a5e]' : 'text-[#a39476] hover:text-[#f5e1b8] border-b-2 border-transparent'}`}
          >
             <Backpack size={12}/> Инвент
          </button>
          <button 
             onClick={() => setActiveTab('quests')}
             className={`flex-1 min-w-max py-2 px-1 lg:py-3 lg:px-2 text-[8px] lg:text-[9px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-all outline-none ${activeTab === 'quests' ? 'text-[#b89a5e] border-b-2 border-[#b89a5e]' : 'text-[#a39476] hover:text-[#f5e1b8] border-b-2 border-transparent'}`}
          >
             <ScrollText size={12}/> Задания
          </button>
          <button 
             onClick={() => setActiveTab('skills')}
             className={`flex-1 min-w-max py-2 px-1 lg:py-3 lg:px-2 text-[8px] lg:text-[9px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-all outline-none ${activeTab === 'skills' ? 'text-[#b89a5e] border-b-2 border-[#b89a5e]' : 'text-[#a39476] hover:text-[#f5e1b8] border-b-2 border-transparent'}`}
          >
             <Zap size={12}/> Навыки
          </button>
          <button 
             onClick={() => setActiveTab('craft')}
             className={`flex-1 min-w-max py-2 px-1 lg:py-3 lg:px-2 text-[8px] lg:text-[9px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-all outline-none ${activeTab === 'craft' ? 'text-[#b89a5e] border-b-2 border-[#b89a5e]' : 'text-[#a39476] hover:text-[#f5e1b8] border-b-2 border-transparent'}`}
          >
             <Hammer size={12}/> Крафт
          </button>
          <button 
             onClick={() => setActiveTab('codex')}
             className={`flex-1 min-w-max py-2 px-1 lg:py-3 lg:px-2 text-[8px] lg:text-[9px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-all outline-none ${activeTab === 'codex' ? 'text-[#b89a5e] border-b-2 border-[#b89a5e]' : 'text-[#a39476] hover:text-[#f5e1b8] border-b-2 border-transparent'}`}
          >
             <BookOpen size={12}/> Кодекс
          </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto bg-[#0d0c08] p-5 relative z-10 shadow-inner">
        <AnimatePresence mode="wait">
        {activeTab === 'inventory' ? (
            <motion.div 
                key="inventory"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.15 }}
                className="grid grid-cols-4 gap-2"
            >
                {player.inventory.map((item, idx) => (
                    <div 
                        key={idx} 
                        className="aspect-square bg-[#2a261d] border border-[#4a3f28] rounded hover:border-[#b89a5e] cursor-pointer flex items-center justify-center text-xl relative group"
                        onClick={() => item.type !== 'loot' && onUseItem(idx)}
                    >
                        <div className="flex items-center justify-center text-[#b89a5e]">
                            {item.type === 'weapon' ? <Sword size={24} /> : item.type === 'armor' ? <Shield size={24} /> : item.type === 'potion' ? <FlaskConical size={24} /> : <Gem size={24} />}
                        </div>
                        {/* Tooltip */}
                        <div className="absolute hidden group-hover:block top-full left-1/2 -translate-x-1/2 mt-2 w-32 p-2 bg-black/90 border border-[#b89a5e] rounded z-50 pointer-events-none">
                            <div className="text-[10px] text-[#f5e1b8] font-bold uppercase mb-1">{item.name}</div>
                            <div className="text-[9px] text-[#e0d2b4]/60 mb-1">{item.description}</div>
                            {item.type !== 'loot' && (
                                <div className="text-[8px] text-green-400 font-bold">Клик (Использ.)</div>
                            )}
                        </div>
                    </div>
                ))}
                {/* Empty slots for visual padding */}
                {Array.from({ length: Math.max(0, 16 - player.inventory.length) }).map((_, i) => (
                   <div key={`empty-${i}`} className="aspect-square bg-[#2a261d] border border-[#4a3f28] rounded opacity-30"></div>
                ))}
            </motion.div>
        ) : activeTab === 'quests' ? (
            <motion.div 
                key="quests"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.15 }}
                className="space-y-3"
            >
                {quests.length === 0 ? (
                    <div className="text-center text-gray-500 text-xs italic mt-4">Нет активных заданий</div>
                ) : (
                    quests.map(q => (
                        <div key={q.id} className="bg-[#2a261d] border border-[#4a3f28] rounded p-3 relative overflow-hidden">
                            {q.status === 'completed' && <div className="absolute inset-0 bg-green-900/10 pointer-events-none"></div>}
                            <div className="flex justify-between items-start mb-1">
                                <h4 className={`text-xs font-bold ${q.status === 'completed' ? 'text-green-500/70 line-through' : 'text-[#b89a5e]'}`}>{q.title}</h4>
                            </div>
                            <p className="text-[10px] text-[#e0d2b4]/70 mb-2 leading-tight">{q.description}</p>
                            <div className="flex items-center gap-1 text-[9px] text-[#b89a5e] mb-2 uppercase tracking-wide">
                                <span>Выдал:</span> <span className="text-[#f5e1b8]">{q.issuer}</span>
                            </div>
                            <div className="space-y-1 mt-2">
                                {q.objectives.map(obj => (
                                    <div key={obj.id} className="flex justify-between items-center text-[10px]">
                                        <span className={`${obj.currentCount >= obj.targetCount ? 'text-green-500' : 'text-gray-400'}`}>• {obj.description}</span>
                                        <span className="text-[#b89a5e]/80">
                                            {obj.currentCount}/{obj.targetCount}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </motion.div>
        ) : activeTab === 'skills' ? (
            <motion.div 
                key="skills"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.15 }}
                className="flex flex-col items-center pt-2 relative w-full"
            >
                {/* Root Skill: Damage Bonus */}
                <div className="bg-[#1a1812] border border-[#b89a5e]/50 rounded-md p-3 w-4/5 text-center relative z-10 shadow-[0_4px_20px_rgba(184,154,94,0.1)]">
                    <h4 className="text-[10px] font-bold text-[#b89a5e] uppercase mb-1">
                        Сила: <span className="text-[#f5e1b8]">{player.skills?.damageBonus || 0} ур.</span>
                    </h4>
                    <p className="text-[9px] text-[#e0d2b4]/70 mb-2 leading-tight">+3 базового урона за ур.</p>
                    <button 
                        onClick={() => onUpgradeSkill('damageBonus')}
                        disabled={player.xp < ((player.skills?.damageBonus || 0) * 50 + 50)}
                        className="w-full py-1 text-[9px] uppercase font-bold tracking-widest bg-[#12110c] hover:bg-[#b89a5e]/20 text-[#b89a5e] border border-[#b89a5e]/30 disabled:opacity-30 disabled:cursor-not-allowed rounded transition-colors"
                    >
                        Улучшить ({(player.skills?.damageBonus || 0) * 50 + 50} XP)
                    </button>
                </div>

                {/* Connecting Lines Canvas */}
                <div className="w-full h-8 relative -mt-1 -mb-1 opacity-30 z-0 flex justify-center">
                    {/* Vertical line down from center */}
                    <div className="absolute top-0 w-[1px] h-4 bg-[#b89a5e]"></div>
                    {/* Horizontal split */}
                    <div className="absolute top-4 w-3/5 h-[1px] bg-[#b89a5e]"></div>
                    {/* Vertical lines down to children */}
                    <div className="absolute top-4 left-[20%] w-[1px] h-4 bg-[#b89a5e]"></div>
                    <div className="absolute top-4 right-[20%] w-[1px] h-4 bg-[#b89a5e]"></div>
                </div>
                
                <div className="flex w-full justify-between gap-3 px-1 relative z-10">
                    {/* Branch 1: Crit Chance */}
                    <div className="bg-[#1a1812] border border-[#4a3f28] hover:border-[#b89a5e]/40 rounded-md p-2 w-1/2 text-center transition-colors">
                        <h4 className="text-[10px] font-bold text-[#b89a5e] uppercase mb-1">
                            Крит: <span className="text-[#f5e1b8]">{player.skills?.critChance || 0} ур.</span>
                        </h4>
                        <p className="text-[8px] text-[#e0d2b4]/70 mb-2 leading-tight">+5% шанс х2 урона.</p>
                        <button 
                            onClick={() => onUpgradeSkill('critChance')}
                            disabled={player.xp < ((player.skills?.critChance || 0) * 50 + 50)}
                            className="w-full py-1 text-[9px] uppercase font-bold tracking-widest bg-[#12110c] hover:bg-[#b89a5e]/20 text-[#b89a5e] border border-[#b89a5e]/30 disabled:opacity-30 disabled:cursor-not-allowed rounded transition-colors overflow-hidden text-ellipsis whitespace-nowrap"
                        >
                            +{(player.skills?.critChance || 0) * 50 + 50} XP
                        </button>
                    </div>

                    {/* Branch 2: Dodge Chance */}
                    <div className="bg-[#1a1812] border border-[#4a3f28] hover:border-[#b89a5e]/40 rounded-md p-2 w-1/2 text-center transition-colors">
                        <h4 className="text-[10px] font-bold text-[#b89a5e] uppercase mb-1">
                            Уклон: <span className="text-[#f5e1b8]">{player.skills?.dodgeChance || 0} ур.</span>
                        </h4>
                        <p className="text-[8px] text-[#e0d2b4]/70 mb-2 leading-tight">+5% избежать атаки.</p>
                        <button 
                            onClick={() => onUpgradeSkill('dodgeChance')}
                            disabled={player.xp < ((player.skills?.dodgeChance || 0) * 50 + 50)}
                            className="w-full py-1 text-[9px] uppercase font-bold tracking-widest bg-[#12110c] hover:bg-[#b89a5e]/20 text-[#b89a5e] border border-[#b89a5e]/30 disabled:opacity-30 disabled:cursor-not-allowed rounded transition-colors overflow-hidden text-ellipsis whitespace-nowrap"
                        >
                            +{(player.skills?.dodgeChance || 0) * 50 + 50} XP
                        </button>
                    </div>
                </div>
            </motion.div>
        ) : activeTab === 'craft' ? (
            <motion.div 
                key="craft"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.15 }}
                className="space-y-4 pb-10"
            >
                {CRAFTING_RECIPES?.map(recipe => {
                    const canCraft = recipe?.materials?.every(mat => {
                        const countInInv = player.inventory.filter(i => i?.id === mat?.item?.id).length;
                        return countInInv >= mat?.count;
                    }) || false;
                    
                    return (
                        <div key={recipe?.id} className="bg-gradient-to-br from-[#1a1812] to-[#12110c] border border-[#3a311c] hover:border-[#b89a5e]/50 transition-colors rounded-md p-3 relative overflow-hidden group">
                           <div className="flex justify-between items-start mb-2 relative z-10">
                               <div className="flex flex-col">
                                   <h4 className="text-xs font-black uppercase tracking-widest text-[#f5e1b8]">
                                      {recipe?.result?.name}
                                   </h4>
                                   <div className="text-[9px] text-[#a39476] uppercase mt-0.5">{recipe?.result?.description}</div>
                               </div>
                           </div>
                           <div className="space-y-1 mb-3">
                               {recipe?.materials?.map(mat => {
                                   const countInInv = player.inventory.filter(i => i?.id === mat?.item?.id).length;
                                   const isEnough = countInInv >= mat?.count;
                                   return (
                                       <div key={mat?.item?.id} className="flex justify-between items-center text-[10px]">
                                           <span className={isEnough ? 'text-[#e0d2b4]' : 'text-red-400/80'}>{mat?.item?.name}</span>
                                           <span className={isEnough ? 'text-green-500 font-bold' : 'text-red-500 font-bold'}>{countInInv} / {mat?.count}</span>
                                       </div>
                                   );
                               })}
                           </div>
                           <button
                               onClick={() => onCraftItem(recipe?.id)}
                               disabled={!canCraft}
                               className="w-full py-2 text-[10px] uppercase font-bold tracking-widest bg-gradient-to-b from-[#2a261d] to-[#12110c] hover:from-[#b89a5e] hover:to-[#8c7441] hover:text-[#12110c] text-[#b89a5e] border border-[#b89a5e]/30 disabled:opacity-30 disabled:cursor-not-allowed rounded transition-all shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                           >
                               Создать
                           </button>
                        </div>
                    );
                })}
            </motion.div>
        ) : (
            <motion.div 
                key="codex"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.15 }}
                className="flex flex-col gap-3"
            >
                {(!player.codex || player.codex.length === 0) ? (
                    <div className="text-center text-[#a39476] text-xs font-bold py-6 italic opacity-50 uppercase tracking-widest">
                        Кодекс пуст.
                    </div>
                ) : (
                    Object.values(MONSTERS)
                        .filter(monster => player.codex?.includes?.(monster.name))
                        .map((monster, i) => (
                        <div key={i} className="bg-gradient-to-br from-[#1a1812] to-[#12110c] border border-[#3a311c] rounded-md p-3 relative overflow-hidden group">
                            <div className="flex justify-between items-start mb-2 relative z-10">
                                <div className="flex flex-col">
                                    <h4 className={`text-xs font-black uppercase tracking-widest ${monster.isBoss ? 'text-red-400' : 'text-[#f5e1b8]'}`}>
                                        {monster.name}
                                    </h4>
                                    <div className="text-[9px] text-[#a39476] uppercase tracking-widest mt-0.5">
                                        {monster.isBoss ? 'Босс' : 'Монстр'}
                                    </div>
                                </div>
                                <div className="w-6 h-6 rounded flex items-center justify-center border border-[#2a261d] bg-[#0a0907] shadow-inner" style={{ color: monster.color }}>
                                    {monster.isBoss ? <Shield size={12} strokeWidth={2}/> : <Sword size={12}/>}
                                </div>
                            </div>
                            
                            <div className="text-[10px] text-[#d4c5a7] leading-relaxed relative z-10 italic border-l border-[#4a3f28] pl-2 opacity-80 pt-1">
                                "{monster.description || 'Данных нет.'}"
                            </div>
                            <div className="flex gap-4 mt-3 pt-2 border-t border-[#2a261d]/50 text-[9px] text-[#a39476] uppercase tracking-widest font-bold">
                                <span className="flex items-center gap-1.5 object-contain"><Sword size={10} className="text-red-400/70" /> Атака: {monster.attack}</span>
                                <span className="flex items-center gap-1.5"><Shield size={10} className="text-emerald-400/70" /> Защита: {monster.defense}</span>
                            </div>
                        </div>
                    ))
                )}
            </motion.div>
        )}
        </AnimatePresence>
      </div>

      {/* Combat Log */}
      <div className="mx-5 mb-2 mt-2 h-32 bg-[#0a0907] border border-[#2a261d] rounded-md p-3 font-mono text-[10px] overflow-y-auto hide-scrollbar shadow-inner relative z-10">
          <div className="space-y-1">
             {[...logs].reverse().map((log, i) => (
                 <div key={i} className={`${i === logs.length - 1 ? 'text-[#f5e1b8]' : 'text-[#a39476]/50'} animate-fade-in leading-relaxed`}>
                     <span className="opacity-50">[{new Date().toLocaleTimeString('ru-RU', {hour: '2-digit', minute:'2-digit'})}]</span> {log}
                 </div>
             ))}
          </div>
      </div>

      <div className="mx-5 mb-5 mt-2 flex justify-between relative z-10 items-center">
          <span className="text-[9px] text-[#a39476] uppercase tracking-widest opacity-50">v1.2 // S1</span>
          <button 
              onClick={onReset}
              className="px-3 py-1.5 flex items-center gap-1.5 text-[9px] font-bold text-red-500/70 hover:text-red-400 bg-[#12110c] border border-red-900/30 hover:border-red-500/50 rounded transition-colors uppercase tracking-widest"
              title="Удалить сохранение"
          >
              <RotateCcw size={10}/> Сброс
          </button>
      </div>
    </div>
  );
}
