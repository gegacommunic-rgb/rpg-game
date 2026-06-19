import React, { useEffect, useRef, useState, useMemo, CSSProperties } from 'react';
import { GameState, DamageNumber } from '../types';
import { LEVELS } from '../data';
import { DoorOpen } from 'lucide-react';
import { SpriteDefs, KnightSprite, MerchantSprite, EnemyNode, WallSprite, DecorSprite } from './Sprites';
import { audio } from '../audio';

interface MapRendererProps {
  gameState: GameState;
  damageNumbers?: DamageNumber[];
}

const TILE_SIZE = 80;

function getAmbientConfig(biome: string, time: number, now: number) {
    if (biome === 'Mines') {
        const flicker = Math.sin(now / 50) > 0.8 ? 0.05 : 0;
        return { r: 10, g: 8, b: 15, alpha: 0.9 - flicker, holeRadius: 100 + Math.sin(now/200)*10 };
    }
    
    let baseCycle = [
        { t: 0, r: 40, g: 20, b: 60, alpha: 0.6 }, // Dawn
        { t: 0.25, r: 255, g: 255, b: 255, alpha: 0.0 }, // Noon
        { t: 0.5, r: 255, g: 120, b: 40, alpha: 0.4 }, // Dusk
        { t: 0.75, r: 5, g: 5, b: 20, alpha: 0.85 }, // Night
        { t: 1.0, r: 40, g: 20, b: 60, alpha: 0.6 } // Dawn
    ];

    if (biome === 'City') {
        baseCycle = [
            { t: 0, r: 60, g: 60, b: 70, alpha: 0.5 },
            { t: 0.25, r: 80, g: 80, b: 90, alpha: 0.2 },
            { t: 0.5, r: 100, g: 70, b: 60, alpha: 0.6 },
            { t: 0.75, r: 10, g: 10, b: 15, alpha: 0.9 },
            { t: 1.0, r: 60, g: 60, b: 70, alpha: 0.5 }
        ];
    } else if (biome === 'Desert') {
        baseCycle = [
            { t: 0, r: 255, g: 200, b: 150, alpha: 0.3 },
            { t: 0.25, r: 255, g: 250, b: 200, alpha: 0.0 },
            { t: 0.5, r: 255, g: 80, b: 20, alpha: 0.4 },
            { t: 0.75, r: 2, g: 5, b: 25, alpha: 0.8 }, 
            { t: 1.0, r: 255, g: 200, b: 150, alpha: 0.3 }
        ];
    } else if (biome === 'DarkForest') {
         baseCycle = [
            { t: 0, r: 30, g: 50, b: 30, alpha: 0.7 },
            { t: 0.25, r: 50, g: 70, b: 50, alpha: 0.5 },
            { t: 0.5, r: 40, g: 20, b: 40, alpha: 0.8 },
            { t: 0.75, r: 0, g: 5, b: 10, alpha: 0.95 },
            { t: 1.0, r: 30, g: 50, b: 30, alpha: 0.7 }
        ];
    } else if (biome === 'RedSands') {
         baseCycle = [
            { t: 0, r: 150, g: 50, b: 50, alpha: 0.4 },
            { t: 0.25, r: 255, g: 100, b: 100, alpha: 0.1 },
            { t: 0.5, r: 200, g: 30, b: 10, alpha: 0.6 },
            { t: 0.75, r: 15, g: 0, b: 0, alpha: 0.9 },
            { t: 1.0, r: 150, g: 50, b: 50, alpha: 0.4 }
        ];
    }

    let start = baseCycle[0];
    let end = baseCycle[1];
    for (let i=0; i<baseCycle.length-1; i++) {
        if (time >= baseCycle[i].t && time <= baseCycle[i+1].t) {
            start = baseCycle[i];
            end = baseCycle[i+1];
            break;
        }
    }
    const progress = (time - start.t) / (end.t - start.t);
    const r = start.r + (end.r - start.r) * progress;
    const g = start.g + (end.g - start.g) * progress;
    const b = start.b + (end.b - start.b) * progress;
    const alpha = start.alpha + (end.alpha - start.alpha) * progress;

    const flicker = Math.sin(now / 150) * 5;
    return { r, g, b, alpha, holeRadius: 180 + flicker };
}

function Minimap({ gameState }: { gameState: GameState }) {
    const { map, player, entities, currentLevelIndex } = gameState;
    const level = LEVELS[currentLevelIndex];
    const [discovered, setDiscovered] = useState<Set<string>>(new Set());

    useEffect(() => {
        setDiscovered(prev => {
            const next = new Set(prev);
            const radius = 6;
            for (let dy = -radius; dy <= radius; dy++) {
                for (let dx = -radius; dx <= radius; dx++) {
                    if (dx*dx + dy*dy <= radius*radius) {
                        next.add(`${player.x + dx},${player.y + dy}`);
                    }
                }
            }
            return next;
        });
    }, [player.x, player.y, level.id]);

    useEffect(() => {
        setDiscovered(new Set());
    }, [level.id]);

    const M_TILE = 6;
    const centerSize = 144;
    const half = centerSize / 2;

    const offsetX = half - (player.x * M_TILE + M_TILE / 2);
    const offsetY = half - (player.y * M_TILE + M_TILE / 2);

    return (
        <div 
            className="absolute top-6 right-6 z-[100] bg-black/80 border-[3px] border-[#4a3f28] shadow-[0_0_20px_rgba(0,0,0,0.9)] overflow-hidden"
            style={{ width: centerSize, height: centerSize, borderRadius: '50%' }}
        >
            <div 
                className="absolute transition-transform duration-300 pointer-events-none"
                style={{ transform: `translate3d(${offsetX}px, ${offsetY}px, 0)` }}
            >
                {map.map((row, y) => 
                    row.map((cell, x) => {
                        const key = `${x},${y}`;
                        if (!discovered.has(key)) return null;

                        let bg = 'bg-[#1a1812]'; 
                        if (cell === 1) bg = 'bg-[#4a3f28]'; 
                        if (cell === 2) bg = 'bg-yellow-400 animate-pulse';

                        return (
                            <div 
                                key={key}
                                className={`absolute ${bg}`}
                                style={{
                                    left: x * M_TILE,
                                    top: y * M_TILE,
                                    width: M_TILE,
                                    height: M_TILE
                                }}
                            />
                        );
                    })
                )}

                {entities.map(e => {
                    const key = `${e.x},${e.y}`;
                    if (!discovered.has(key)) return null;

                    let bg = '';
                    let scale = 1;
                    if (e.type === 'enemy') { bg = 'bg-red-500'; }
                    else if (e.type === 'merchant') { bg = 'bg-yellow-400 animate-pulse'; scale = 1.2; }
                    else if (e.type === 'npc') { bg = 'bg-green-400 animate-pulse'; scale = 1.2; }
                    else if (e.type === 'decor') { bg = 'bg-[#4a3f28]'; scale = 0.8; }
                    
                    if (!bg) return null;

                    return (
                        <div 
                            key={e.id}
                            className={`absolute ${bg} rounded-full`}
                            style={{
                                left: e.x * M_TILE - (M_TILE * scale - M_TILE)/2,
                                top: e.y * M_TILE - (M_TILE * scale - M_TILE)/2,
                                width: M_TILE * scale,
                                height: M_TILE * scale,
                                boxShadow: e.type === 'decor' ? 'none' : '0 0 4px rgba(0,0,0,0.8)'
                            }}
                        />
                    );
                })}

                {/* Player Marker */}
                <div 
                    className="absolute bg-blue-400 rounded-full z-10"
                    style={{
                        left: player.x * M_TILE - (M_TILE * 1.5 - M_TILE)/2,
                        top: player.y * M_TILE - (M_TILE * 1.5 - M_TILE)/2,
                        width: M_TILE * 1.5,
                        height: M_TILE * 1.5,
                        boxShadow: '0 0 6px rgba(96,165,250,0.8)'
                    }}
                />
            </div>
            
            <div className="absolute inset-0 pointer-events-none rounded-full" style={{ boxShadow: 'inset 0 0 15px rgba(0,0,0,1)' }}></div>
        </div>
    );
}

export function MapRenderer({ gameState, damageNumbers = [] }: MapRendererProps) {
  const { map, player, entities, currentLevelIndex } = gameState;
  const level = LEVELS[currentLevelIndex];

  const containerRef = useRef<HTMLDivElement>(null);
  const ambientRef = useRef<HTMLDivElement>(null);
  const colorGradeRef = useRef<HTMLDivElement>(null);
  const [dim, setDim] = useState({ w: 800, h: 600 });

  useEffect(() => {
    audio.playAmbient(level.biome);
    return () => {
      audio.stopAmbient();
    };
  }, [level.biome]);

  useEffect(() => {
    const updateDim = () => {
      if (containerRef.current) {
        setDim({ w: containerRef.current.clientWidth, h: containerRef.current.clientHeight });
      }
    };
    updateDim();
    window.addEventListener('resize', updateDim);
    return () => window.removeEventListener('resize', updateDim);
  }, []);

  useEffect(() => {
    let animationFrameId: number;
    const cycleDuration = 120000; // 2 minutes for a full day/night

    const updateLighting = () => {
      const now = Date.now();
      const elapsed = now % cycleDuration;
      const time = elapsed / cycleDuration;
      
      const { r, g, b, alpha, holeRadius } = getAmbientConfig(level.biome, time, now);

      if (ambientRef.current) {
        ambientRef.current.style.background = `radial-gradient(circle at 50% 50%, rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${Math.max(0, alpha - 0.7)}) ${holeRadius}px, rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${alpha}) ${holeRadius + 200}px)`;
      }
      if (colorGradeRef.current) {
        colorGradeRef.current.style.backgroundColor = `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${alpha * 0.4})`;
      }

      animationFrameId = requestAnimationFrame(updateLighting);
    };

    updateLighting();
    return () => cancelAnimationFrame(animationFrameId);
  }, [level.biome]);

  const renderables = useMemo(() => {
    const items: Array<{
      type: 'wall' | 'player' | 'enemy' | 'merchant' | 'exit' | 'decor' | 'npc' | 'oracle';
      x: number;
      y: number;
      id: string;
      data?: any;
    }> = [];

    map.forEach((row, y) => {
      row.forEach((cell, x) => {
        if (cell === 1) items.push({ type: 'wall', x, y, id: `wall-${x}-${y}` });
        if (cell === 2) items.push({ type: 'exit', x, y, id: `exit-${x}-${y}` });
      });
    });

    entities.forEach(e => {
      items.push({ type: e.type, x: e.x, y: e.y, id: e.id, data: e });
    });

    items.push({ type: 'player', x: player.x, y: player.y, id: 'player' });

    // Important: sort by Y to achieve 2.5D depth
    items.sort((a, b) => a.y - b.y);
    return items;
  }, [map, entities, player.x, player.y]);

  const mapBg = `url(#floor-${level.biome})`;
  const fallbackBg = {
    Forest: '#1a2414',
    Desert: '#2d2516',
    DarkForest: '#12101a',
    Mines: '#161514',
    RedSands: '#2b1616',
    City: '#333333',
  }[level.biome] || '#000';

  // Camera coordinates (center map on player)
  const mapWidth = level.width * TILE_SIZE;
  const mapHeight = level.height * TILE_SIZE;
  
  // Calculate offset to center the player
  let offsetX = (dim.w / 2) - (player.x * TILE_SIZE + TILE_SIZE / 2);
  let offsetY = (dim.h / 2) - (player.y * TILE_SIZE + TILE_SIZE / 2);

  // Optional: clamp camera to map bounds if map is larger than screen
  // if (mapWidth > dim.w) {
  //    offsetX = Math.min(0, Math.max(dim.w - mapWidth, offsetX));
  // }
  // if (mapHeight > dim.h) {
  //    offsetY = Math.min(0, Math.max(dim.h - mapHeight, offsetY));
  // }

  return (
    <div ref={containerRef} className="absolute inset-0 flex overflow-hidden font-serif select-none" style={{ backgroundColor: fallbackBg }}>
      <SpriteDefs />

      {/* Persistent Vignette overlay for depth */}
      <div className="absolute inset-0 pointer-events-none z-50 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]"></div>
      
      {/* HUD Info */}
      <div className="absolute top-6 left-0 w-full text-center z-50 pointer-events-none">
        <div className="inline-block px-10 py-1.5 bg-[#1a1812]/95 border-y-2 border-[#b89a5e] text-[#b89a5e] font-bold tracking-widest text-xl italic shadow-2xl backdrop-blur-md uppercase filter drop-shadow-[0_0_15px_rgba(184,154,94,0.4)]">
           {level.biome.replace(/([A-Z])/g, ' $1').trim()} - {level.name}
        </div>
      </div>

      {/* Moving Camera Layer */}
      <div 
        className="absolute top-0 left-0 transition-transform duration-300 ease-out"
        style={{ 
            transform: `translate3d(${offsetX}px, ${offsetY}px, 0)`,
            width: mapWidth,
            height: mapHeight
        }}
      >
        {/* Floor Layer */}
        <div 
           className="absolute inset-0 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
           style={{ background: mapBg, filter: 'contrast(1.1) saturate(0.8)' }}
        />

        {/* Entities and Walls (Y-Sorted) */}
        {renderables.map(item => {
           const screenX = item.x * TILE_SIZE;
           const screenY = item.y * TILE_SIZE;
           const baseStyle: React.CSSProperties = {
               position: 'absolute',
               width: TILE_SIZE,
               height: TILE_SIZE * 1.5, // taller than wide for perspective
               transform: `translate3d(${screenX}px, ${screenY - (TILE_SIZE * 0.5)}px, 0)`,
           };

           if (item.type === 'wall') {
               return <WallSprite key={item.id} biome={level.biome} style={baseStyle} />;
           }
           if (item.type === 'decor') {
               return <DecorSprite key={item.id} type={item.data.decorType} style={baseStyle} />;
           }
           if (item.type === 'exit') {
               return (
                  <div key={item.id} className="absolute z-0 flex items-center justify-center pointer-events-none transition-all duration-300" style={{
                      transform: `translate3d(${screenX}px, ${screenY}px, 0)`, width: TILE_SIZE, height: TILE_SIZE
                  }}>
                      <div className="absolute inset-0 m-4 bg-[#b89a5e]/20 rounded-full shadow-[0_0_60px_rgba(184,154,94,0.9)] animate-[pulse_2s_ease-in-out_infinite] border-4 border-[#b89a5e] flex items-center justify-center backdrop-blur-sm">
                         <DoorOpen className="text-[#f5e1b8] drop-shadow-[0_0_15px_rgba(245,225,184,1)] animate-bounce" size={40} />
                      </div>
                  </div>
               )
           }
           if (item.type === 'player') {
               return (
                   <div key={item.id} className="absolute z-40 transition-transform duration-200 flex flex-col items-center justify-end drop-shadow-[0_20px_20px_rgba(0,0,0,0.9)]" style={baseStyle}>
                       {/* Light aura around player */}
                       <div className="absolute top-[60%] w-32 h-32 bg-[#b89a5e]/5 rounded-full filter blur-xl pointer-events-none"></div>
                       <KnightSprite className="w-[110%] h-[110%] animate-float drop-shadow-[0_0_10px_rgba(0,0,0,0.8)] filter contrast-125" />
                   </div>
               );
           }
           if (item.type === 'npc') {
               return (
                   <div key={item.id} className="absolute z-30 pointer-events-none flex flex-col items-center justify-end drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)] filter contrast-125" style={baseStyle}>
                       <div className="absolute -top-4 text-[10px] text-[#a78bfa] font-bold px-3 py-1 rounded shadow-xl bg-[#1a1812]/95 border border-[#a78bfa] whitespace-nowrap animate-pulse">
                          Житель (?)
                       </div>
                       <MerchantSprite className="w-[90%] h-[90%] animate-float-slow hue-rotate-[270deg]" />
                   </div>
               )
           }
           if (item.type === 'oracle') {
               return (
                   <div key={item.id} className="absolute z-30 pointer-events-none flex flex-col items-center justify-end drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)] filter contrast-125" style={baseStyle}>
                       <div className="absolute top-[60%] w-24 h-24 bg-[#a855f7]/30 rounded-full filter blur-xl pointer-events-none animate-pulse"></div>
                       <div className="absolute -top-4 text-[10px] text-[#a855f7] font-bold px-3 py-1 rounded shadow-xl bg-[#1a1812]/95 border border-[#a855f7] whitespace-nowrap animate-bounce">
                          Оракул
                       </div>
                       <MerchantSprite className="w-[110%] h-[110%] animate-float-slow hue-rotate-[180deg]" />
                   </div>
               )
           }
           if (item.type === 'merchant') {
               return (
                   <div key={item.id} className="absolute z-30 pointer-events-none flex flex-col items-center justify-end drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)] filter contrast-125" style={baseStyle}>
                       <div className="absolute -top-4 text-[10px] text-[#b89a5e] font-bold px-3 py-1 rounded shadow-xl bg-[#1a1812]/95 border border-[#b89a5e] whitespace-nowrap animate-pulse">
                          Торговец (Наступите)
                       </div>
                       <MerchantSprite className="w-[100%] h-[100%] animate-float-slow" />
                   </div>
               )
           }
           if (item.type === 'npc') {
               return (
                   <div key={item.id} className="absolute z-30 pointer-events-none flex flex-col items-center justify-end drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)] filter contrast-125" style={baseStyle}>
                       <div className="absolute -top-4 text-[10px] text-blue-300 font-bold px-3 py-1 rounded shadow-xl bg-[#1a1812]/95 border border-blue-500 whitespace-nowrap animate-pulse text-center">
                          {item.data?.name || "NPC"}
                       </div>
                       <EnemyNode name={item.data?.name || "NPC"} color={item.data?.color || '#3b82f6'} className="w-[80%] h-[80%] animate-float-slow" />
                   </div>
               )
           }
           if (item.type === 'enemy') {
               const e = item.data;
               return (
                   <div key={item.id} className="absolute z-20 transition-transform duration-300 pointer-events-none drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)] filter contrast-125" style={baseStyle}>
                      <EnemyNode name={e.name} isBoss={e.isBoss} color={e.color || '#ef4444'} className="w-full h-full" />
                      {/* Healthbar */}
                       <div className="absolute top-[85%] left-1/2 -translate-x-1/2 w-16 flex flex-col items-center pointer-events-none z-50">
                            <div className="w-full h-2 bg-[#1a1812] border-2 border-[#4a3f28] rounded-[3px] overflow-hidden drop-shadow-xl">
                                <div className="h-full bg-red-600 transition-all duration-200 shadow-[inset_0_0_5px_rgba(0,0,0,0.5)]" style={{ width: `${(e.hp/e.maxHp)*100}%`}}></div>
                            </div>
                        </div>
                   </div>
               )
           }
           return null;
        })}

        {/* Combat Effects: Floating Damage Numbers */}
        {damageNumbers.map(d => {
            const color = d.type === 'heal' ? 'text-green-400' : d.type === 'player' ? 'text-red-500' : 'text-orange-400';
            const offset = (Math.random() - 0.5) * 40;
            return (
               <div 
                  key={d.id} 
                  className={`absolute pointer-events-none z-[100] font-black text-3xl drop-shadow-[0_0_10px_rgba(0,0,0,1)] ${color} animate-damage`}
                  style={{
                      left: d.x * TILE_SIZE + TILE_SIZE / 2 + offset,
                      top: d.y * TILE_SIZE + TILE_SIZE / 2,
                      transform: 'translate(-50%, -100%)'
                  }}
               >
                  {d.value}
               </div>
            )
        })}

      </div>
      
      {/* Lighting Overlays */}
      <div ref={colorGradeRef} className="absolute inset-0 pointer-events-none z-[60] mix-blend-multiply transition-colors duration-[2000ms]"></div>
      <div ref={ambientRef} className="absolute inset-0 pointer-events-none z-[70]"></div>

      {/* Biome Specific Particle Effects */}
      {(level.biome === 'Forest' || level.biome === 'Castle') && (
        <>
          <div className="absolute inset-0 pointer-events-none z-[75] bg-blue-900/10 mix-blend-overlay"></div>
          <div className="absolute inset-0 pointer-events-none z-[75] overflow-hidden">
             {[...Array(60)].map((_, i) => (
               <div 
                  key={i} 
                  className="absolute w-[2px] h-10 bg-blue-300/40 rounded-full"
                  style={{
                     top: `${Math.random() * -20}%`,
                     left: `${Math.random() * 100}%`,
                     animation: `rain ${0.5 + Math.random() * 0.5}s linear infinite`,
                     animationDelay: `${Math.random() * 2}s`
                  }}
               ></div>
             ))}
          </div>
        </>
      )}

      {level.biome === 'Ice' && (
        <>
          <div className="absolute inset-0 pointer-events-none z-[75] bg-white/10 mix-blend-overlay"></div>
          <div className="absolute inset-0 pointer-events-none z-[75] overflow-hidden">
             {[...Array(80)].map((_, i) => (
               <div 
                  key={i} 
                  className="absolute w-2 h-2 bg-white/80 rounded-full blur-[1px]"
                  style={{
                     top: `${Math.random() * -20}%`,
                     left: `${Math.random() * 100}%`,
                     animation: `snow ${2 + Math.random() * 3}s linear infinite`,
                     animationDelay: `${Math.random() * 3}s`
                  }}
               ></div>
             ))}
          </div>
          {/* Visibility Constraint */}
          <div className="absolute inset-0 pointer-events-none z-[76] rounded-full" style={{ background: 'radial-gradient(circle at center, transparent 30%, rgba(200,210,220,0.6) 80%)' }}></div>
        </>
      )}

      {level.biome === 'Desert' && (
        <>
          <div className="absolute inset-0 pointer-events-none z-[75] overflow-hidden">
             {[...Array(40)].map((_, i) => (
               <div 
                  key={i} 
                  className="absolute w-6 h-2 bg-[#d4b996] rounded-full filter blur-[3px] opacity-0"
                  style={{
                     top: `${Math.random() * 100}%`,
                     left: `${Math.random() * 100}%`,
                     animation: `dust ${1.5 + Math.random() * 2}s linear infinite`,
                     animationDelay: `${Math.random() * 3}s`
                  }}
               ></div>
             ))}
          </div>
          {/* Visibility Constraint */}
          <div className="absolute inset-0 pointer-events-none z-[76] rounded-full" style={{ background: 'radial-gradient(circle at center, transparent 20%, rgba(212,185,150,0.7) 100%)' }}></div>
        </>
      )}
      
      {level.biome === 'Mines' && (
        <div className="absolute inset-0 pointer-events-none z-[75] overflow-hidden">
           {[...Array(30)].map((_, i) => (
             <div 
                key={i} 
                className="absolute w-1 h-1 bg-[#1a1c23] shadow-md shadow-black rounded-full"
                style={{
                   top: `${Math.random() * 100}%`,
                   left: `${Math.random() * 100}%`,
                   animation: `float-particle ${4 + Math.random() * 4}s ease-in-out infinite alternate`,
                   animationDelay: `${Math.random() * 4}s`
                }}
             ></div>
           ))}
        </div>
      )}

      <Minimap gameState={gameState} />
    </div>
  );
}

