import { useState, useEffect, useCallback } from 'react';
import { GameState, PlayerState, EntityState, LevelData, Item, GameStatus, Biome, Quest, DamageNumber } from './types';
import { LEVELS, ITEMS, CRAFTING_RECIPES } from './data';
import { generateMapCoordinates } from './mapGenerator';
import { audio } from './audio';

const INITIAL_PLAYER: PlayerState = {
  id: 'player_1',
  name: 'Рыцарь',
  type: 'player',
  x: 1,
  y: 1,
  hp: 100,
  maxHp: 100,
  attack: 10,
  defense: 5,
  xp: 0,
  maxXp: 100,
  level: 1,
  gold: 0,
  inventory: [ITEMS.heal_potion],
  equipment: {
    head: null,
    chest: ITEMS.leather_armor,
    weapon: ITEMS.wood_sword
  },
  codex: [],
  color: '#3b82f6',
  sprite: 'Knight',
  skills: {
    damageBonus: 0,
    critChance: 0,
    dodgeChance: 0
  }
};

const SAVE_KEY = 'rpg_save_data';

export function useGameEngine() {
  const [damageNumbers, setDamageNumbers] = useState<DamageNumber[]>([]);
  const [screenShake, setScreenShake] = useState(false);

  const showDamage = useCallback((value: number | string, x: number, y: number, type: 'player' | 'enemy' | 'heal') => {
    const id = Date.now() + Math.random().toString();
    setDamageNumbers(prev => [...prev, { id, value, x, y, type }]);
    setTimeout(() => {
      setDamageNumbers(prev => prev.filter(n => n.id !== id));
    }, 1000);
  }, []);

  const triggerShake = useCallback(() => {
    setScreenShake(true);
    setTimeout(() => setScreenShake(false), 300);
  }, []);

  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      try {
         const parsed = JSON.parse(saved);
         if (parsed && parsed.player) {
             if (!parsed.quests) {
                 parsed.quests = [
                    {
                        id: 'q1',
                        title: 'Первые шаги',
                        description: 'Вы начали свое путешествие. Осмотрите окрестности и найдите торговца.',
                        status: 'active',
                        issuer: 'Староста деревни',
                        objectives: [
                            { id: 'o1', description: 'Найти торговца', targetCount: 1, currentCount: 0 }
                        ]
                    }
                ];
             }
             if (parsed.activeDialog === undefined) {
                 parsed.activeDialog = null;
             }
             if (!parsed.player.skills) {
                 parsed.player.skills = { damageBonus: 0, critChance: 0, dodgeChance: 0 };
             }
             if (!parsed.player.equipment) {
                 parsed.player.equipment = { head: null, chest: null, weapon: null };
             }
             if (!parsed.player.codex) {
                 parsed.player.codex = [];
             }
             return parsed;
         }
      } catch (e) {
         console.error("Failed to load save", e);
      }
    }

    const level = LEVELS[0];
    const { map, entities } = generateMapCoordinates(level, INITIAL_PLAYER);
    return {
      player: { ...INITIAL_PLAYER },
      currentLevelIndex: 0,
      entities,
      map,
      status: 'PLAYING',
      activeDialog: null,
      logs: ['Добро пожаловать в игру. Путешествие начинается!'],
      quests: [
          {
              id: 'q1',
              title: 'Первые шаги',
              description: 'Вы начали свое путешествие. Осмотрите окрестности и найдите торговца.',
              status: 'active',
              issuer: 'Староста деревни',
              objectives: [
                  { id: 'o1', description: 'Найти торговца', targetCount: 1, currentCount: 0 }
              ]
          }
      ]
    };
  });

  useEffect(() => {
    localStorage.setItem(SAVE_KEY, JSON.stringify(gameState));
  }, [gameState]);

  const addLog = useCallback((message: string) => {
    setGameState(prev => ({
      ...prev,
      logs: [message, ...prev.logs].slice(0, 5)
    }));
  }, []);

  const movePlayer = useCallback((dx: number, dy: number) => {
    setGameState(prev => {
      if (prev.status !== 'PLAYING') return prev;

      const newX = prev.player.x + dx;
      const newY = prev.player.y + dy;

      // Check bounds & walls
      if (prev.map[newY][newX] === 1) return prev;

      // Check entities (Combat & Interact)
      const targetEntity = prev.entities.find(e => e.x === newX && e.y === newY);
      
      if (targetEntity) {
        if (targetEntity.type === 'decor') return prev;
        if (targetEntity.type === 'enemy') {
          // COMBAT Math
          const damageBonus = prev.player.skills?.damageBonus || 0;
          const critChance = prev.player.skills?.critChance || 0;
          const dodgeChance = prev.player.skills?.dodgeChance || 0;

          const playerTotalAtk = prev.player.attack + (prev.player.equipment?.weapon?.attackBonus || 0) + (damageBonus * 3);
          const isCrit = Math.random() < (critChance * 0.05);
          const enemyDmg = Math.max(1, playerTotalAtk - targetEntity.defense) * (isCrit ? 2 : 1);
          
          const newEntities = [...prev.entities];
          const entityIdx = newEntities.findIndex(e => e.id === targetEntity.id);
          
          let updatedEnemy = { ...targetEntity, hp: targetEntity.hp - enemyDmg };
          
          let dmgLog = isCrit ? `КРИТ! Вы ударили ${targetEntity.name} на ${enemyDmg} урона.` : `Вы ударили ${targetEntity.name} на ${enemyDmg} урона.`;
          let newLogs = [dmgLog];
          let updatedPlayer = { ...prev.player };
          
          audio.playHitEnemy();
          triggerShake();
          showDamage(isCrit ? `${enemyDmg}!` : enemyDmg, targetEntity.x, targetEntity.y, 'enemy');

          let newQuests = [...prev.quests];
          if (updatedEnemy.hp <= 0) {
            newLogs.push(`${targetEntity.name} повержен!`);
            // Loot & XP
            const xpGained = updatedEnemy.isBoss ? 75 : 15;
            const goldGained = updatedEnemy.isBoss ? 40 : Math.floor(Math.random() * 4) + 1;
            updatedPlayer.xp += xpGained;
            updatedPlayer.gold += goldGained;
            newLogs.push(`Получено ${xpGained} XP, ${goldGained} золота.`);
            
            // Level up
            if (updatedPlayer.xp >= updatedPlayer.maxXp) {
                updatedPlayer.level += 1;
                updatedPlayer.xp -= updatedPlayer.maxXp;
                updatedPlayer.maxXp = Math.floor(updatedPlayer.maxXp * 1.5);
                updatedPlayer.maxHp += 20;
                updatedPlayer.hp = updatedPlayer.maxHp;
                updatedPlayer.attack += 3;
                updatedPlayer.defense += 2;
                newLogs.push(`Новый уровень! Ваш уровень ${updatedPlayer.level}.`);
            }

            if (updatedEnemy.isBoss) {
               updatedPlayer.inventory.push(ITEMS.boss_core);
               newLogs.push(`Вы подобрали Ядро Босса.`);
               audio.playPickup();

               // Quest Updates
               if (updatedEnemy.name === 'Некромант Короля') {
                   newQuests = newQuests.map(q => q.id === 'castle_quest' ? { ...q, objectives: q.objectives.map(o => o.id === 'castle_o1' ? {...o, currentCount: 1} : o) } : q);
               } else if (updatedEnemy.name === 'Падший Король') {
                   newQuests = newQuests.map(q => q.id === 'castle_quest' ? { ...q, status: 'completed', objectives: q.objectives.map(o => o.id === 'castle_o2' ? {...o, currentCount: 1} : o) } : q);
               } else if (updatedEnemy.name === 'Главарь Бандитов' && newQuests.some(q => q.id === 'quest_relics')) {
                   updatedPlayer.inventory.push(ITEMS.relic_1);
                   newLogs.push(`Вы подобрали Солнечный диск!`);
                   newQuests = newQuests.map(q => q.id === 'quest_relics' ? { ...q, objectives: q.objectives.map(o => o.id === 'relic_1' ? {...o, currentCount: 1} : o) } : q);
               } else if (updatedEnemy.name === 'Каменный Голем' && newQuests.some(q => q.id === 'quest_relics')) {
                   updatedPlayer.inventory.push(ITEMS.relic_2);
                   newLogs.push(`Вы подобрали Осколок вечности!`);
                   newQuests = newQuests.map(q => q.id === 'quest_relics' ? { ...q, objectives: q.objectives.map(o => o.id === 'relic_2' ? {...o, currentCount: 1} : o) } : q);
               }

            } else if (Math.random() > 0.6) {
               updatedPlayer.inventory.push(ITEMS.heal_potion);
               newLogs.push(`Вы нашли Зелье лечения.`);
               audio.playPickup();
            }

            newEntities.splice(entityIdx, 1);
          } else {
            // Enemy attacks back
            const isDodged = Math.random() < (dodgeChance * 0.05);
            if (isDodged) {
               newLogs.push(`Вы уклонились от атаки ${targetEntity.name}!`);
               newEntities[entityIdx] = updatedEnemy;
               showDamage("Уклон", updatedPlayer.x, updatedPlayer.y, 'heal');
            } else {
               const enemyTotalAtk = updatedEnemy.attack;
               const playerTotalDef = prev.player.defense + (prev.player.equipment?.chest?.defenseBonus || 0) + (prev.player.equipment?.head?.defenseBonus || 0);
               const playerDmg = Math.max(1, enemyTotalAtk - playerTotalDef);
               updatedPlayer.hp -= playerDmg;
               newLogs.push(`${targetEntity.name} бьет вас на ${playerDmg} урона.`);
               newEntities[entityIdx] = updatedEnemy;
               audio.playTakeDamage();
               triggerShake();
               showDamage(playerDmg, updatedPlayer.x, updatedPlayer.y, 'player');
            }
          }

          let newStatus = prev.status;
          if (updatedPlayer.hp <= 0) {
              newLogs.push('Вы погибли! ИГРА ОКОНЧЕНА.');
              newStatus = 'GAME_OVER';
          }

          return { ...prev, player: updatedPlayer, entities: newEntities, quests: newQuests, logs: [...newLogs, ...prev.logs].slice(0, 5), status: newStatus };
        } else if (targetEntity.type === 'merchant') {
            const updatedQuests = prev.quests.map(q => {
               if (q.status !== 'completed' && q.id === 'q1') {
                   return { 
                       ...q, 
                       status: 'completed', 
                       objectives: q.objectives.map(o => o.id === 'o1' ? { ...o, currentCount: 1 } : o) 
                   } as Quest;
               }
               return q;
            });

            return {
                ...prev,
                status: 'DIALOG',
                quests: updatedQuests,
                activeDialog: {
                    speaker: targetEntity.name,
                    text: ["Здравствуй, путник.", "Взгляни на мои товары, быть может тебе что-то приглянется."],
                    currentIndex: 0,
                    onEndAction: 'shop'
                }
            };
        } else if (targetEntity.type === 'npc') {
            let updatedQuests = [...prev.quests];
            let dialogTexts = targetEntity.dialogText || ["..."];

            if (targetEntity.id === 'npc_arch') {
                 if (!updatedQuests.some(q => q.id === 'quest_relics')) {
                     updatedQuests.push({
                         id: 'quest_relics',
                         title: 'Утерянные Реликвии',
                         description: 'Собери древние артефакты для Ордена.',
                         status: 'active',
                         issuer: 'Архивариус',
                         objectives: [
                             { id: 'relic_1', description: 'Добыть Солнечный диск (Бандиты в Пустыне)', targetCount: 1, currentCount: 0 },
                             { id: 'relic_2', description: 'Добыть Осколок Вечности (Каменный Голем в Шахтах)', targetCount: 1, currentCount: 0 },
                             { id: 'relic_final', description: 'Принести реликвии связному в Городе', targetCount: 1, currentCount: 0 }
                         ]
                     });
                 }
            } else if (targetEntity.id === 'npc_brother') {
                 const hasRelic = prev.player.inventory.some(i => i.id === 'relic_1');
                 if (hasRelic) {
                     dialogTexts = ["Спасибо, что нашел Солнечный диск!", "Теперь найди Осколок Вечности в Шахтах.", "Поспеши, время на исходе."];
                 }
            } else if (targetEntity.id === 'npc_contact') {
                 const hasRelic1 = prev.player.inventory.some(i => i.id === 'relic_1');
                 const hasRelic2 = prev.player.inventory.some(i => i.id === 'relic_2');
                 if (hasRelic1 && hasRelic2) {
                     dialogTexts = ["Невероятно! Ты собрал обе реликвии!", "Сила Ордена восстановлена. Спасибо тебе, герой."];
                     updatedQuests = updatedQuests.map(q => q.id === 'quest_relics' ? { ...q, status: 'completed', objectives: q.objectives.map(o => o.id === 'relic_final' ? {...o, currentCount: 1} : o) } : q);
                 } else {
                     dialogTexts = ["Возвращайся, когда соберешь обе реликвии... Орден ждет."];
                 }
            }

            return {
                ...prev,
                status: 'DIALOG',
                quests: updatedQuests,
                activeDialog: {
                    speaker: targetEntity.name,
                    text: dialogTexts,
                    currentIndex: 0,
                    onEndAction: 'none'
                }
            };
        }
      } // ВОТ ЭТА СКОБКА БЫЛА ПОТЕРЯНА!

      // Check Exit
      if (prev.map[newY][newX] === 2) {
          const nextIndex = prev.currentLevelIndex + 1;
          if (nextIndex >= LEVELS.length) {
              return { ...prev, status: 'VICTORY', logs: ['ВЫ ПРОШЛИ ИГРУ! СЛАВА РЫЦАРЮ!', ...prev.logs].slice(0,5) };
          }
          const nextLevel = LEVELS[nextIndex];
          let updatedPlayer = { ...prev.player };
          const { map: newMap, entities: newEntities } = generateMapCoordinates(nextLevel, updatedPlayer);
          
          let newQuests = [...prev.quests];
          // Quest generation on Biome Change
          if (nextLevel.biome === 'City' && !newQuests.some(q => q.id === 'city_quest')) {
              newQuests.push({
                  id: 'city_quest',
                  title: 'Тьма Столицы',
                  description: 'Город охвачен безумием. Найдите Башню Алхимика и попытайтесь выяснить причину порчи.',
                  status: 'active',
                  issuer: 'Случайный Выживший',
                  objectives: [
                      { id: 'city_o1', description: 'Добраться до Башни Алхимика (ур. 33)', targetCount: 1, currentCount: 0 }
                  ]
              });
          }
          if (nextLevel.biome === 'Castle' && !newQuests.some(q => q.id === 'castle_quest')) {
              newQuests.push({
                  id: 'castle_quest',
                  title: 'Конец Пути',
                  description: 'Покончите с Падшим Королем.',
                  status: 'active',
                  issuer: 'Связной Ордена',
                  objectives: [
                      { id: 'castle_o1', description: 'Уничтожить Некроманта', targetCount: 1, currentCount: 0 },
                      { id: 'castle_o2', description: 'Победить Короля', targetCount: 1, currentCount: 0 }
                  ]
              });
          }

          if (nextLevel.id === '33') {
             // Reaching alchemist tower
             newQuests = newQuests.map(q => q.id === 'city_quest' ? { ...q, status: 'completed', objectives: q.objectives.map(o => ({...o, currentCount: 1})) } : q);
          }

          return {
              ...prev,
              currentLevelIndex: nextIndex,
              map: newMap,
              entities: newEntities,
              player: updatedPlayer,
              quests: newQuests,
              logs: [`Вы вошли в: ${nextLevel.name}`, ...prev.logs].slice(0,5)
          }
      }

      // Move simply
      audio.playStep();

      let newEntities = [...prev.entities];
      let newLogs = [...prev.logs];
      
      // Random dynamic encounter
      if (Math.random() < 0.015) {
          const emptyPos = () => {
             let ex, ey, attempts = 0;
             do {
                 ex = Math.floor(Math.random() * (prev.map[0].length - 4)) + 2;
                 ey = Math.floor(Math.random() * (prev.map.length - 4)) + 2;
                 attempts++;
             } while ((prev.map[ey][ex] !== 0 || Math.abs(ex - newX) < 5 || Math.abs(ey - newY) < 5 || newEntities.some(e => e.x === ex && e.y === ey)) && attempts < 50);
             return attempts < 50 ? {x: ex, y: ey} : null;
          };
          
          if (Math.random() < 0.6) {
              const level = LEVELS[prev.currentLevelIndex];
              const randTemplate = level.enemies[Math.floor(Math.random() * level.enemies.length)];
              const pos = emptyPos();
              if (pos) {
                  newEntities.push({
                      ...randTemplate,
                      id: `dyn_elite_${Date.now()}`,
                      name: `Элитный ${randTemplate.name}`,
                      hp: randTemplate.maxHp * 3,
                      maxHp: randTemplate.maxHp * 3,
                      attack: randTemplate.attack * 2,
                      defense: randTemplate.defense * 2,
                      isBoss: true,
                      color: '#ef4444',
                      x: pos.x,
                      y: pos.y
                  });
                  newLogs.unshift('Вы чувствуете мощное присутствие. Элитный враг появился!');
              }
          } else {
              const pos = emptyPos();
              if (pos && !newEntities.some(e => e.type === 'merchant')) {
                  newEntities.push({
                      id: `dyn_merchant_${Date.now()}`,
                      name: 'Странствующий Торговец',
                      x: pos.x,
                      y: pos.y,
                      hp: 999,
                      maxHp: 999,
                      attack: 0,
                      defense: 0,
                      type: 'merchant',
                      color: '#fbbf24'
                  });
                  newEntities.push({ id: `decor_dyn_${Date.now()}`, name: 'Fire', x: pos.x-1, y: pos.y, hp:1, maxHp:1, attack:0, defense:0, type:'decor', decorType: 'campfire' });
                  newLogs.unshift('Вы слышите звон монет. Рядом появился торговец!');
              }
          }
      }

      let updatedPlayer = { ...prev.player, x: newX, y: newY };
      let newBossArrival: { name: string } | null = prev.bossArrival || null;
      let newSeenBosses = [...(updatedPlayer.seenBosses || [])];
      
      // Check for boss arrival
      const bossInRange = newEntities.find(e => e.isBoss && Math.abs(e.x - newX) <= 5 && Math.abs(e.y - newY) <= 5 && !newSeenBosses.includes(e.id));
      if (bossInRange) {
         newBossArrival = { name: bossInRange.name };
         newSeenBosses.push(bossInRange.id);
         updatedPlayer.seenBosses = newSeenBosses;
      }

      return {
          ...prev,
          player: updatedPlayer,
          entities: newEntities,
          logs: newLogs.slice(0, 5),
          bossArrival: newBossArrival
      };
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': case 'w': case 'W': case 'ц': case 'Ц': movePlayer(0, -1); break;
        case 'ArrowDown': case 's': case 'S': case 'ы': case 'Ы': movePlayer(0, 1); break;
        case 'ArrowLeft': case 'a': case 'A': case 'ф': case 'Ф': movePlayer(-1, 0); break;
        case 'ArrowRight': case 'd': case 'D': case 'в': case 'В': movePlayer(1, 0); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movePlayer]);

  const useItem = useCallback((itemIndex: number) => {
    setGameState(prev => {
        const item = prev.player.inventory[itemIndex];
        if (!item) return prev;

        let np = { ...prev.player };
        let newLogs = [...prev.logs];
        np.inventory = [...np.inventory];
        np.inventory.splice(itemIndex, 1);

        if (item.type === 'potion') {
            const healAmount = Math.min(np.maxHp - np.hp, item.power || 0);
            np.hp += healAmount;
            newLogs.unshift(`Вы выпили ${item.name}.`);
            audio.playPickup();
            showDamage(`+${healAmount}`, np.x, np.y, 'heal');
        } else if (item.slot) {
            const currentEquipped = np.equipment[item.slot];
            if (currentEquipped) {
               np.inventory.push(currentEquipped);
               if (currentEquipped.hpBonus) {
                   np.maxHp -= currentEquipped.hpBonus;
                   np.hp = Math.min(np.hp, np.maxHp);
               }
            }
            np.equipment = { ...np.equipment, [item.slot]: item };
            
            if (item.hpBonus) {
               np.maxHp += item.hpBonus;
               np.hp += item.hpBonus;
            }

            newLogs.unshift(`Вы экипировали ${item.name}.`);
            audio.playPickup();
        } else {
            // Cannot use loot
            return prev;
        }

        return { ...prev, player: np, logs: newLogs.slice(0,5) };
    });
  }, []);

  const closeMerchant = useCallback(() => {
      setGameState(prev => ({ ...prev, status: 'PLAYING' }));
  }, []);

  const buyItem = useCallback((item: Item) => {
      setGameState(prev => {
          if (prev.player.gold >= item.value) {
              audio.playPickup();
              return {
                  ...prev,
                  player: {
                      ...prev.player,
                      gold: prev.player.gold - item.value,
                      inventory: [...prev.player.inventory, item]
                  },
                  logs: [`Куплено: ${item.name}`, ...prev.logs].slice(0,5)
              }
          }
          return prev;
      });
  }, []);

  const sellItem = useCallback((itemIndex: number) => {
      setGameState(prev => {
          const item = prev.player.inventory[itemIndex];
          if (!item) return prev;
          
          let newInv = [...prev.player.inventory];
          newInv.splice(itemIndex, 1);
          
          audio.playPickup();
          return {
              ...prev,
              player: {
                  ...prev.player,
                  gold: prev.player.gold + Math.floor(item.value * 0.7), // sell for 70%
                  inventory: newInv
              },
              logs: [`Продано: ${item.name}`, ...prev.logs].slice(0,5)
          }
      });
  }, []);

  const advanceDialog = useCallback(() => {
      setGameState(prev => {
          if (prev.status !== 'DIALOG' || !prev.activeDialog) return prev;
          
          const ad = prev.activeDialog;
          if (ad.currentIndex < ad.text.length - 1) {
              return { ...prev, activeDialog: { ...ad, currentIndex: ad.currentIndex + 1 }};
          } else {
              if (ad.onEndAction === 'shop') {
                  return { ...prev, status: 'MERCHANT', activeDialog: null };
              }
              return { ...prev, status: 'PLAYING', activeDialog: null };
          }
      });
  }, []);

  const resetGame = useCallback(() => {
    localStorage.removeItem(SAVE_KEY);
    const level = LEVELS[0];
    const { map, entities } = generateMapCoordinates(level, INITIAL_PLAYER);
    setGameState({
      player: { ...INITIAL_PLAYER },
      currentLevelIndex: 0,
      entities,
      map,
      status: 'PLAYING',
      activeDialog: null,
      logs: ['Добро пожаловать в игру. Путешествие начинается!'],
      quests: [
          {
              id: 'q1',
              title: 'Первые шаги',
              description: 'Вы начали свое путешествие. Осмотрите окрестности и найдите торговца.',
              status: 'active',
              issuer: 'Староста деревни',
              objectives: [
                  { id: 'o1', description: 'Найти торговца', targetCount: 1, currentCount: 0 }
              ]
          }
      ]
    });
  }, []);

  const upgradeSkill = useCallback((skillType: 'damageBonus' | 'critChance' | 'dodgeChance') => {
    setGameState(prev => {
      const xpCost = prev.player.skills[skillType] * 50 + 50; 
      if (prev.player.xp >= xpCost) {
          const np = { ...prev.player };
          np.xp -= xpCost;
          np.skills = { ...np.skills, [skillType]: np.skills[skillType] + 1 };
          return { ...prev, player: np, logs: [`Навык улучшен!`, ...prev.logs].slice(0, 50) };
      }
      return prev;
    });
  }, []);

  const craftItem = useCallback((recipeId: string) => {
      setGameState(prev => {
          const recipe = CRAFTING_RECIPES.find((r: any) => r.id === recipeId);
          if (!recipe) return prev;
          
          let np = { ...prev.player, inventory: [...prev.player.inventory] };
          
          // Verify
          let canCraft = true;
          for (const mat of recipe.materials) {
              const countInInv = np.inventory.filter(i => i.id === mat.item.id).length;
              if (countInInv < mat.count) {
                  canCraft = false;
                  break;
              }
          }
          if (!canCraft) return prev;
          
          // Remove
          for (const mat of recipe.materials) {
              for (let i=0; i<mat.count; i++) {
                  const idx = np.inventory.findIndex(invItem => invItem.id === mat.item.id);
                  if (idx !== -1) {
                      np.inventory.splice(idx, 1);
                  }
              }
          }
          
          // Add result
          np.inventory.push(recipe.result);
          audio.playPickup();
          return { ...prev, player: np, logs: [`Вы создали: ${recipe.result.name}!`, ...prev.logs].slice(0, 5) };
      });
  }, []);

  const clearBossArrival = useCallback(() => {
    setGameState(prev => ({ ...prev, bossArrival: null }));
  }, []);

  return { gameState, useItem, closeMerchant, buyItem, sellItem, advanceDialog, resetGame, upgradeSkill, craftItem, damageNumbers, screenShake, clearBossArrival };
}