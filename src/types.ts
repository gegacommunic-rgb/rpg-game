export interface EntityState {
  id: string;
  name: string;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
  isBoss?: boolean;
  type: 'player' | 'enemy' | 'merchant' | 'decor' | 'npc';
  decorType?: 'tent' | 'campfire' | 'barrel' | 'ruins' | 'tree' | 'house' | 'fountain' | 'statue' | 'cart';
  dialogText?: string[];
  description?: string;
  sprite?: string;
  color?: string;
}

export interface LevelData {
  id: string;
  name: string;
  biome: Biome;
  width: number;
  height: number;
  hasMerchant?: boolean;
  enemies: Omit<EntityState, 'x' | 'y' | 'id'>[];
  enemyCount: number;
  specialNpcs?: { id: string, name: string, dialogText?: string[], color?: string }[];
}

export type GameStatus = 'PLAYING' | 'MERCHANT' | 'GAME_OVER' | 'VICTORY' | 'DIALOG';