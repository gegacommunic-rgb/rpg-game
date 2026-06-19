import { GameState, Item } from '../types';
import { ITEMS } from '../data';
import { Coins, X, LogOut, Package } from 'lucide-react';

interface MerchantProps {
  gameState: GameState;
  onClose: () => void;
  onBuy: (item: Item) => void;
  onSell: (index: number) => void;
}

export function MerchantOverlay({ gameState, onClose, onBuy, onSell }: MerchantProps) {
  const { player } = gameState;
  
  // Basic merchant inventory
  const merchantItems = [
      ITEMS.heal_potion,
      ITEMS.big_heal_potion,
      ITEMS.iron_sword,
      ITEMS.steel_sword,
      ITEMS.obsidian_blade,
      ITEMS.leather_helmet,
      ITEMS.iron_helmet,
      ITEMS.knight_helmet,
      ITEMS.leather_armor,
      ITEMS.iron_armor,
      ITEMS.knight_armor,
      ITEMS.shadow_cloak,
      ITEMS.crown_of_shadows,
  ];

  return (
    <div className="absolute inset-0 z-[200] flex items-center justify-center p-8 font-serif pointer-events-none">
       <div className="w-full max-w-4xl bg-[#1a1812] border-2 border-[#b89a5e] rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col max-h-full overflow-hidden pointer-events-auto">
           
           <div className="p-4 border-b-2 border-[#4a3f28] flex items-center justify-between bg-[#12110c]">
               <h2 className="text-xl text-[#b89a5e] font-bold tracking-widest uppercase flex items-center gap-2">
                   <Package size={24} /> Товары Купца
               </h2>
               <div className="flex items-center gap-4">
                   <div className="flex items-center gap-2 text-yellow-500 bg-[#2a261d] px-4 py-1.5 rounded border border-[#4a3f28] shadow-inner">
                       <Coins size={18} />
                       <span className="font-bold">{player.gold} Золота</span>
                   </div>
                   <button onClick={onClose} className="p-2 bg-[#2a261d] hover:bg-red-900 border border-[#4a3f28] rounded text-[#e0d2b4] hover:text-white transition-colors">
                       <X size={20} />
                   </button>
               </div>
           </div>

           <div className="flex-1 flex overflow-hidden">
               {/* BUY ITEMS */}
               <div className="flex-1 p-6 border-r-2 border-[#4a3f28] overflow-y-auto">
                   <h3 className="text-[#b89a5e] uppercase tracking-widest text-xs mb-4 font-bold flex items-center justify-between border-b border-[#4a3f28] pb-2">
                       <span>Купить</span>
                       <span>Цены</span>
                   </h3>
                   <div className="space-y-3">
                       {merchantItems.map(item => (
                           <div key={item.id} className="flex grid grid-cols-4 items-center bg-[#2a261d] p-3 rounded border border-[#4a3f28] hover:border-[#b89a5e] transition-colors">
                               <div className="col-span-2">
                                   <div className="font-bold text-[#f5e1b8] text-sm">{item.name}</div>
                                   <div className="text-[10px] text-[#e0d2b4]/60">{item.description}</div>
                               </div>
                               <div className="flex items-center gap-1 text-yellow-500 font-bold text-sm justify-center">
                                   <Coins size={14} /> {item.value}
                               </div>
                               <div className="flex justify-end">
                                   <button 
                                       onClick={() => onBuy(item)}
                                       disabled={player.gold < item.value}
                                       className="px-4 py-1.5 bg-[#1a1812] hover:bg-[#b89a5e] disabled:opacity-50 disabled:hover:bg-[#1a1812] text-[#b89a5e] hover:text-black font-bold text-[10px] uppercase rounded transition-colors border border-[#4a3f28] disabled:hover:text-[#b89a5e]"
                                   >
                                       Купить
                                   </button>
                               </div>
                           </div>
                       ))}
                   </div>
               </div>

               {/* SELL ITEMS */}
               <div className="w-1/3 p-6 bg-[#1a1812]/50 overflow-y-auto">
                   <h3 className="text-[#b89a5e] uppercase tracking-widest text-xs mb-4 font-bold flex items-center justify-between border-b border-[#4a3f28] pb-2">
                       <span>Ваш Инвентарь</span>
                       <span>Ваша Выручка</span>
                   </h3>
                   <div className="space-y-3">
                       {player.inventory.length === 0 && <div className="text-[#e0d2b4]/50 text-[10px] italic">Инвентарь пуст</div>}
                       {player.inventory.map((item, idx) => (
                           <div key={idx} className="flex flex-col bg-[#2a261d] p-3 rounded border border-[#4a3f28] hover:border-[#b89a5e] transition-colors">
                               <div className="font-bold text-[#f5e1b8] text-sm mb-1">{item.name}</div>
                               <div className="flex items-center justify-between mt-2">
                                   <div className="flex items-center gap-1 text-yellow-500 font-bold text-sm">
                                       <Coins size={14} /> +{Math.floor(item.value * 0.7)}
                                   </div>
                                   <button 
                                       onClick={() => onSell(idx)}
                                       className="px-4 py-1.5 bg-[#1a1812] hover:bg-red-900/80 text-red-400 hover:text-red-100 font-bold text-[10px] uppercase rounded transition-colors border border-[#4a3f28]"
                                   >
                                       Продать
                                   </button>
                               </div>
                           </div>
                       ))}
                   </div>
               </div>
           </div>

           <div className="p-4 bg-[#12110c] border-t-2 border-[#4a3f28] flex justify-end">
               <button onClick={onClose} className="px-6 py-2 bg-[#2a261d] hover:bg-[#b89a5e] text-[#f5e1b8] hover:text-black border border-[#4a3f28] rounded font-bold transition-colors flex items-center gap-2 uppercase tracking-wide text-xs">
                   <LogOut size={16} /> Покинуть Торговца
               </button>
           </div>
       </div>
    </div>
  );
}
