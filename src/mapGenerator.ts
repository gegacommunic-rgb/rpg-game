import { LevelData, EntityState, GameState, PlayerState } from './types';

// 0: Floor
// 1: Wall
// 2: Exit
// 3: Merchant

export function generateMapCoordinates(level: LevelData, player: PlayerState): { map: number[][], entities: EntityState[], startPos: { x: number, y: number } } {
  const map: number[][] = [];
  
  // Use a cellular automata approach for more natural clusters
  for (let y = 0; y < level.height; y++) {
    const row: number[] = [];
    for (let x = 0; x < level.width; x++) {
      if (x === 0 || y === 0 || x === level.width - 1 || y === level.height - 1) {
        row.push(1); // Boundary walls
      } else {
        // More clustered walls
        if (Math.random() < 0.12) {
          row.push(1);
        } else {
          row.push(0); // Floor
        }
      }
    }
    map.push(row);
  }

  // Define Player start
  let startX = 2;
  let startY = 2;
  map[startY][startX] = 0;
  map[startY+1][startX] = 0;
  map[startY][startX+1] = 0;
  
  // Define Exit far away
  let exitX = level.width - 3;
  let exitY = level.height - 3;
  map[exitY][exitX] = 2; // 2 is Exit
  map[exitY-1][exitX] = 0;
  map[exitY][exitX-1] = 0;

  const entities: EntityState[] = [];
  let idCounter = 0;

  const getEmptyPos = () => {
      let ex, ey, attempts = 0;
      do {
          ex = Math.floor(Math.random() * (level.width - 4)) + 2;
          ey = Math.floor(Math.random() * (level.height - 4)) + 2;
          attempts++;
      } while ((map[ey][ex] !== 0 || (ex < 5 && ey < 5) || (Math.abs(ex - exitX) < 3 && Math.abs(ey - exitY) < 3) || entities.some(e => e.x === ex && e.y === ey)) && attempts < 100);
      return attempts < 100 ? {x: ex, y: ey} : null;
  };

  // Generate Environment Decor
  const decorCount = Math.floor((level.width * level.height) * 0.05); // 5% of map is decor
  for(let i=0; i<decorCount; i++) {
        const pos = getEmptyPos();
        if(pos) {
            const types: ('tree'|'ruins'|'barrel'|'campfire'|'tent')[] = ['tree', 'tree', 'ruins', 'barrel'];
            if(level.hasMerchant) types.push('tent', 'campfire', 'campfire', 'barrel', 'barrel');
            
            entities.push({
                id: `decor_${idCounter++}`,
                name: 'Decor',
                x: pos.x,
                y: pos.y,
                hp: 1, maxHp: 1, attack: 0, defense: 0,
                type: 'decor',
                decorType: types[Math.floor(Math.random() * types.length)]
            });
        }
  }

  // Define Merchant
  if (level.hasMerchant) {
    const mx = Math.floor(level.width / 2);
    const my = Math.floor(level.height / 2);
    // Clear area around merchant
    for(let dy=-2; dy<=2; dy++) {
        for(let dx=-2; dx<=2; dx++) {
             if(map[my+dy] && map[my+dy][mx+dx] !== undefined) map[my+dy][mx+dx] = 0;
        }
    }
    
    entities.push({
      id: `merchant_${idCounter++}`,
      name: 'Бродячий Торговец',
      x: mx,
      y: my,
      hp: 999,
      maxHp: 999,
      attack: 0,
      defense: 0,
      type: 'merchant',
      color: '#fbbf24'
    });
    
    // Add merchant tent and fire
    entities.push({ id: `decor_${idCounter++}`, name: 'Tent', x: mx-1, y: my-1, hp:1, maxHp:1, attack:0, defense:0, type:'decor', decorType: 'tent' });
    entities.push({ id: `decor_${idCounter++}`, name: 'Fire', x: mx+1, y: my+1, hp:1, maxHp:1, attack:0, defense:0, type:'decor', decorType: 'campfire' });

    // Spawn some Townsfolk NPCs
    const npcDialogs = [
        ["Приветствую, путник.", "Этот лес опасен, не ходи туда без зелий."],
        ["Ты видел вожака гоблинов?", "Говорят, он прячется в самой чаще..."],
        ["Здесь хотя бы безопасно.", "Но по ночам из леса доносятся жуткие звуки."],
        ["Эй! У торговца можно купить зелья.", "Не экономь на своем здоровье!"],
        ["Я пришел из далеких краев.", "Впереди тебя ждут пески и древние руины."]
    ];

    for (let i = 0; i < 2; i++) {
        const npcPos = getEmptyPos();
        if (npcPos) {
           entities.push({
              id: `npc_${idCounter++}`,
              name: 'Житель',
              x: npcPos.x,
              y: npcPos.y,
              hp: 1, maxHp: 1, attack: 0, defense: 0,
              type: 'npc',
              dialogText: npcDialogs[Math.floor(Math.random() * npcDialogs.length)],
              color: '#a78bfa'
           });
        }
    }
  }

  if (level.specialNpcs) {
      for (const snpc of level.specialNpcs) {
          const npcPos = getEmptyPos();
          if (npcPos) {
             entities.push({
                id: snpc.id,
                name: snpc.name,
                x: npcPos.x,
                y: npcPos.y,
                hp: 9999, maxHp: 9999, attack: 0, defense: 0,
                type: 'npc',
                dialogText: snpc.dialogText || ["..."],
                color: snpc.color || '#38bdf8'
             });
          }
      }
  }

  // Spawn Enemies
  for (let i = 0; i < level.enemyCount; i++) {
      const randTemplate = level.enemies[Math.floor(Math.random() * level.enemies.length)];
      const pos = getEmptyPos();

      if (pos) {
          entities.push({
              ...randTemplate,
              id: `enemy_${idCounter++}`,
              x: pos.x,
              y: pos.y
          });
      }
  }

  // Random Encounters: Elite Monsters
  if (Math.random() < 0.25) {
      const randTemplate = level.enemies[Math.floor(Math.random() * level.enemies.length)];
      const pos = getEmptyPos();
      if (pos) {
          entities.push({
              ...randTemplate,
              id: `elite_${idCounter++}`,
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
      }
  }

  // Random Encounters: Traveling Merchant
  if (!level.hasMerchant && Math.random() < 0.15) {
      const pos = getEmptyPos();
      if (pos) {
          entities.push({
              id: `rand_merchant_${idCounter++}`,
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
          entities.push({ id: `decor_${idCounter++}`, name: 'Fire', x: pos.x-1, y: pos.y, hp:1, maxHp:1, attack:0, defense:0, type:'decor', decorType: 'campfire' });
      }
  }

  // Update codex with encountered enemies for this level
  const newCodex = player.codex ? [...player.codex] : [];
  level.enemies.forEach(en => {
      if (!newCodex.includes(en.name)) {
          newCodex.push(en.name);
      }
  });
  player.codex = newCodex;

  // Update player pos silently
  player.x = startX;
  player.y = startY;

  return { map, entities, startPos: { x: startX, y: startY } };
}