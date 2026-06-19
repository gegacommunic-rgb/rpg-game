import { Item, LevelData, EntityState } from './types';

// ================= ITEMS =================
export const ITEMS: Record<string, Item> = {
  // WEAPONS
  wood_sword: { id: 'wood_sword', name: 'Деревянный меч', type: 'weapon', slot: 'weapon', value: 50, power: 2, attackBonus: 2, description: 'Старый тренировочный меч.', icon: 'Sword' },
  iron_sword: { id: 'iron_sword', name: 'Железный меч', type: 'weapon', slot: 'weapon', value: 250, power: 5, attackBonus: 5, description: 'Надежный клинок.', icon: 'Sword' },
  steel_sword: { id: 'steel_sword', name: 'Стальной бастард', type: 'weapon', slot: 'weapon', value: 800, power: 12, attackBonus: 12, description: 'Отличный меч для опытного рыцаря.', icon: 'Sword '},
  obsidian_blade: { id: 'obsidian_blade', name: 'Обсидиановый клинок', type: 'weapon', slot: 'weapon', value: 2500, power: 25, attackBonus: 25, description: 'Острое оружие из недр земли.', icon: 'Kebab' },
  dragon_slayer: { id: 'dragon_slayer', name: 'Убийца Драконов', type: 'weapon', slot: 'weapon', value: 8000, power: 50, attackBonus: 50, description: 'Легендарный меч, излучающий жар.', icon: 'Flame' },
  
  // HEAD
  leather_helmet: { id: 'leather_helmet', name: 'Кожаная шапка', type: 'armor', slot: 'head', value: 80, defenseBonus: 1, hpBonus: 10, description: 'Простая шапка из кожи. Дает немного здоровья.', icon: 'HardHat' },
  iron_helmet: { id: 'iron_helmet', name: 'Железный шлем', type: 'armor', slot: 'head', value: 350, defenseBonus: 3, hpBonus: 30, description: 'Крепкий шлем для защиты головы.', icon: 'HardHat' },
  knight_helmet: { id: 'knight_helmet', name: 'Рыцарский шлем', type: 'armor', slot: 'head', value: 1000, defenseBonus: 7, hpBonus: 70, description: 'Полный шлем с забралом.', icon: 'HardHat' },
  crown_of_shadows: { id: 'crown_of_shadows', name: 'Корона Теней', type: 'armor', slot: 'head', value: 2800, defenseBonus: 12, hpBonus: 150, description: 'Темная корона, дарующая жизненную силу.', icon: 'Crown' },

  // ARMOR (CHEST)
  leather_armor: { id: 'leather_armor', name: 'Кожаная броня', type: 'armor', slot: 'chest', value: 100, power: 2, defenseBonus: 2, description: 'Легкая защита из дубленой кожи.', icon: 'Shield' },
  iron_armor: { id: 'iron_armor', name: 'Железная кираса', type: 'armor', slot: 'chest', value: 400, power: 6, defenseBonus: 6, description: 'Тяжелая, но надежная броня.', icon: 'Shield' },
  knight_armor: { id: 'knight_armor', name: 'Рыцарские латы', type: 'armor', slot: 'chest', value: 1200, power: 15, defenseBonus: 15, description: 'Полный латный доспех.', icon: 'Shield' },
  shadow_cloak: { id: 'shadow_cloak', name: 'Теневой плащ', type: 'armor', slot: 'chest', value: 3000, power: 22, defenseBonus: 22, description: 'Поглощает удары и скрывает во тьме.', icon: 'Shirt' },

  // POTIONS
  heal_potion: { id: 'heal_potion', name: 'Зелье лечения', type: 'potion', value: 50, power: 30, description: 'Восстанавливает 30 ХП.', icon: 'FlaskConical' },
  big_heal_potion: { id: 'big_heal_potion', name: 'Большое зелье', type: 'potion', value: 150, power: 100, description: 'Восстанавливает 100 ХП.', icon: 'FlaskConical' },
  
  // LOOT
  wolf_pelt: { id: 'wolf_pelt', name: 'Волчья шкура', type: 'loot', value: 15, description: 'Можно выгодно продать купцам.', icon: 'Gem' },
  goblin_ear: { id: 'goblin_ear', name: 'Ухо гоблина', type: 'loot', value: 10, description: 'Жутковатый трофей.', icon: 'Gem' },
  gemstone: { id: 'gemstone', name: 'Драгоценный камень', type: 'loot', value: 300, description: 'Сверкающий сапфир.', icon: 'Gem' },
  boss_core: { id: 'boss_core', name: 'Ядро Босса', type: 'loot', value: 1500, description: 'Пульсирующее магическое ядро.', icon: 'Sparkles' },

  // QUEST ITEMS
  relic_1: { id: 'relic_1', name: 'Солнечный диск', type: 'loot', value: 0, description: 'Древняя реликвия песков.', icon: 'Sun' },
  relic_2: { id: 'relic_2', name: 'Осколок вечности', type: 'loot', value: 0, description: 'Кристалл вечного льда.', icon: 'Snowflake' },

  // NEW CRAFTABLE/MERCHANT ITEMS
  wolf_helmet: { id: 'wolf_helmet', name: 'Волчий шлем', type: 'armor', slot: 'head', value: 150, defenseBonus: 2, hpBonus: 20, description: 'Сделан из шкур свирепых волков.', icon: 'HardHat' },
  goblin_armor: { id: 'goblin_armor', name: 'Гоблинская броня', type: 'armor', slot: 'chest', value: 150, defenseBonus: 4, description: 'Легкая броня, украшенная трофеями.', icon: 'Shield' },
  gem_sword: { id: 'gem_sword', name: 'Сапфировый меч', type: 'weapon', slot: 'weapon', value: 1200, power: 18, attackBonus: 18, description: 'Лезвие испускает мерцающий свет.', icon: 'Sword' },
  golden_crown: { id: 'golden_crown', name: 'Золотая корона', type: 'armor', slot: 'head', value: 3000, defenseBonus: 5, hpBonus: 100, description: 'Символ власти. Идеальна для правителей.', icon: 'Crown' },
  boss_slayer: { id: 'boss_slayer', name: 'Палач Боссов', type: 'weapon', slot: 'weapon', value: 5000, power: 45, attackBonus: 45, description: 'Двуручный клинок, питающийся ядрами боссов.', icon: 'Sword' }
};

export interface Recipe {
  id: string;
  result: Item;
  materials: { item: Item; count: number }[];
}

export const CRAFTING_RECIPES: Recipe[] = [
  {
      id: 'r_wolf_helmet',
      result: ITEMS.wolf_helmet,
      materials: [
          { item: ITEMS.wolf_pelt, count: 3 }
      ]
  },
  {
      id: 'r_goblin_armor',
      result: ITEMS.goblin_armor,
      materials: [
          { item: ITEMS.goblin_ear, count: 5 },
          { item: ITEMS.leather_armor, count: 1 }
      ]
  },
  {
      id: 'r_gem_sword',
      result: ITEMS.gem_sword,
      materials: [
          { item: ITEMS.iron_sword, count: 1 },
          { item: ITEMS.gemstone, count: 2 }
      ]
  },
  {
      id: 'r_golden_crown',
      result: ITEMS.golden_crown,
      materials: [
          { item: ITEMS.iron_helmet, count: 1 },
          { item: ITEMS.gemstone, count: 3 }
      ]
  },
  {
      id: 'r_boss_slayer',
      result: ITEMS.boss_slayer,
      materials: [
          { item: ITEMS.steel_sword, count: 1 },
          { item: ITEMS.boss_core, count: 1 },
          { item: ITEMS.gemstone, count: 1 }
      ]
  }
];

// ================= ENEMIES & BOSSES =================
export const MONSTERS: Record<string, Omit<EntityState, 'x' | 'y' | 'id'>> = {
  // FOREST
  wolf: { name: 'Волк', type: 'enemy', hp: 15, maxHp: 15, attack: 3, defense: 1, color: '#6b7280', description: 'Обычный лесной хищник. Охотится стаями, но в этих лесах они стали крупнее и агрессивнее.' },
  goblin: { name: 'Гоблин', type: 'enemy', hp: 20, maxHp: 20, attack: 4, defense: 2, color: '#16a34a', description: 'Мерзкие, мелкие создания. Любят блестящие вещи и нападают из засады.' },
  goblin_boss: { name: 'Гоблин-Вожак', type: 'enemy', isBoss: true, hp: 60, maxHp: 60, attack: 8, defense: 4, color: '#14532d', description: 'Крупный гоблин, захвативший власть благодаря своей силе и жестокости.' },
  treant_boss: { name: 'Древний Энт', type: 'enemy', isBoss: true, hp: 100, maxHp: 100, attack: 12, defense: 8, color: '#3f6212', description: 'Древний дух леса, оскверненный тьмой. Его кора крепка как сталь, а удары сокрушают валуны.' },
  
  // DESERT
  scorpion: { name: 'Скорпион', type: 'enemy', hp: 30, maxHp: 30, attack: 7, defense: 5, color: '#f59e0b', description: 'Огромное насекомое с ядовитым жалом. Маскируется в песках.' },
  bandit: { name: 'Головорез', type: 'enemy', hp: 40, maxHp: 40, attack: 10, defense: 3, color: '#b45309', description: 'Изгнанник, грабящий путников в пустошах. Вооружен стальной саблей.' },
  worm_boss: { name: 'Песчаный Червь', type: 'enemy', isBoss: true, hp: 150, maxHp: 150, attack: 18, defense: 5, color: '#92400e', description: 'Гигантское подземное чудовище, способное проглотить повозку целиком. Чувствует малейшие вибрации.' },
  bandit_boss: { name: 'Главарь Бандитов', type: 'enemy', isBoss: true, hp: 180, maxHp: 180, attack: 15, defense: 10, color: '#78350f', description: 'Безжалостный лидер пустынных грабителей. Очень хитер и опытен в боях.' },

  // DARK FOREST
  dark_spirit: { name: 'Темный дух', type: 'enemy', hp: 50, maxHp: 50, attack: 14, defense: 6, color: '#4c1d95', description: 'Сгусток проклятой энергии, оставшийся от павших воинов. Питается страхом.' },
  werewolf: { name: 'Оборотень', type: 'enemy', hp: 70, maxHp: 70, attack: 16, defense: 8, color: '#374151', description: 'Проклятый человек, запертый в обличии зверя навсегда. Невероятно силен и быстр.' },
  shadow_boss: { name: 'Теневой Охотник', type: 'enemy', isBoss: true, hp: 250, maxHp: 250, attack: 25, defense: 12, color: '#1e3a8a', description: 'Сущность из другой реальности. Он не оставляет следов и атакует исподтишка.' },
  witch_boss: { name: 'Ведьма Леса', type: 'enemy', isBoss: true, hp: 220, maxHp: 220, attack: 30, defense: 8, color: '#701a75', description: 'Изгнанная колдунья, заключившая сделку с демонами. Практикует запретную магию крови.' },

  // MINES
  skeleton: { name: 'Скелет-Шахтер', type: 'enemy', hp: 80, maxHp: 80, attack: 18, defense: 15, color: '#cbd5e1', description: 'Ожившие останки тех, кто добывал здесь руду столетия назад. Ходят без устали.' },
  gargoyle: { name: 'Горгулья', type: 'enemy', hp: 110, maxHp: 110, attack: 22, defense: 20, color: '#475569', description: 'Каменные химеры, пробудившиеся из-за раскопок. Практически неуязвимы к легкому оружию.' },
  abbot_boss: { name: 'Падший Настоятель', type: 'enemy', isBoss: true, hp: 350, maxHp: 350, attack: 35, defense: 18, color: '#881337', description: 'Когда-то святой человек, ныне — служитель некромантического культа. Владеет темной аурой.' },
  golem_boss: { name: 'Каменный Голем', type: 'enemy', isBoss: true, hp: 500, maxHp: 500, attack: 28, defense: 35, color: '#334155', description: 'Создание древних мастеров-гномов, сошедшее с ума без контроля хозяина. Его удары смертельны.' },

  // RED SANDS
  fire_elemental: { name: 'Элементаль Огня', type: 'enemy', hp: 150, maxHp: 150, attack: 40, defense: 10, color: '#ef4444', description: 'Оживший сгусток чистой лавы. Оставляет после себя пепел и сжигает все на пути.' },
  cultist: { name: 'Культист Крови', type: 'enemy', hp: 130, maxHp: 130, attack: 35, defense: 15, color: '#9f1239', description: 'Фанатик, поклоняющийся древним драконам. Использует силу собственной крови в бою.' },
  ifrit_boss: { name: 'Огненный Ифрит', type: 'enemy', isBoss: true, hp: 700, maxHp: 700, attack: 60, defense: 25, color: '#ea580c', description: 'Древний дух пламени, освободившийся из старинной печати. Испепеляет целые армии.' },
  dragon_boss: { name: 'Багровый Дракон', type: 'enemy', isBoss: true, hp: 1200, maxHp: 1200, attack: 85, defense: 45, color: '#7f1d1d', description: 'Верховный правитель Красных Песков. Пламя из его пасти способно расплавить даже замковые врата.' },

  // ICE
  frost_wolf: { name: 'Ледяной Волк', type: 'enemy', hp: 200, maxHp: 200, attack: 45, defense: 20, color: '#93c5fd', description: 'Крупнейшие волки на континенте. Их укус пробирает холодом до самых костей.' },
  ice_troll: { name: 'Снежный Тролль', type: 'enemy', hp: 300, maxHp: 300, attack: 55, defense: 30, color: '#60a5fa', description: 'Огромный свирепый примат, способный замораживать добычу своим дыханием.' },
  yeti_boss: { name: 'Йети-Разрушитель', type: 'enemy', isBoss: true, hp: 1500, maxHp: 1500, attack: 90, defense: 40, color: '#1e3a8a', description: 'Легендарное чудовище северных пиков. Одним ударом способен сравнять хижину с землей.' },
  frost_dragon_boss: { name: 'Ледяной Змей', type: 'enemy', isBoss: true, hp: 2500, maxHp: 2500, attack: 120, defense: 60, color: '#bae6fd', description: 'Старший брат Багрового Дракона, повелевающий бурями и льдами. Невероятный противник.' },

  // CITY
  assassin: { name: 'Ассасин-Отступник', type: 'enemy', hp: 250, maxHp: 250, attack: 65, defense: 20, color: '#171717', description: 'Безжалостный убийца. Носит отравленные кинжалы.' },
  city_guard: { name: 'Спятивший Страж', type: 'enemy', hp: 350, maxHp: 350, attack: 60, defense: 45, color: '#3b82f6', description: 'Бывший стражник города, чей разум был захвачен темной магией.' },
  mad_alchemist: { name: 'Безумный Алхимик', type: 'enemy', isBoss: true, hp: 2000, maxHp: 2000, attack: 130, defense: 30, color: '#10b981', description: 'Гений, сошедший с ума в поисках эликсира бессмертия.' },
  griffin_boss: { name: 'Королевский Грифон', type: 'enemy', isBoss: true, hp: 3000, maxHp: 3000, attack: 140, defense: 50, color: '#d97706', description: 'Могущественный хищник, страж небес Оплота.' },

  // CASTLE
  royal_guard: { name: 'Королевский Страж', type: 'enemy', hp: 400, maxHp: 400, attack: 70, defense: 50, color: '#fbbf24', description: 'Элитные воины, не оставившие свой пост даже после смерти. Их броня лучшая в королевстве.' },
  dark_knight: { name: 'Черный Рыцарь', type: 'enemy', hp: 500, maxHp: 500, attack: 85, defense: 60, color: '#111827', description: 'Мастера меча, чьи души поглощены тьмой. Не знают пощады и усталости.' },
  necromancer_boss: { name: 'Некромант Короля', type: 'enemy', isBoss: true, hp: 3000, maxHp: 3000, attack: 150, defense: 70, color: '#4c1d95', description: 'Безумный маг, чей эксперимент с источником магии погрузил континент во мрак и хаос.' },
  fallen_king_boss: { name: 'Падший Король', type: 'enemy', isBoss: true, hp: 8000, maxHp: 8000, attack: 250, defense: 100, color: '#b45309', description: 'Некогда великий правитель, поддавшийся искушению тьмы. Его меч сломал множество героев.' },
};

// ================= LEVELS / PROGRESSION =================
export const LEVELS: LevelData[] = [
  // Forest
  { id: '1', name: 'Окраина леса', biome: 'Forest', width: 25, height: 25, enemyCount: 5, enemies: [MONSTERS.wolf] },
  { id: '2', name: 'Лагерь лесорубов (Торговец)', biome: 'Forest', width: 20, height: 20, enemyCount: 0, hasMerchant: true, enemies: [], specialNpcs: [{ id: 'npc_arch', name: 'Архивариус', color: '#10b981', dialogText: ['Путник! Я ищу утерянные реликвии.', 'Первая "Солнечный диск" украдена Бандитами в Пустыне.', 'Найди её и передай моему брату в Темном Лесу!'] }] },
  { id: '3', name: 'Чаща гоблинов', biome: 'Forest', width: 35, height: 35, enemyCount: 15, enemies: [MONSTERS.goblin, MONSTERS.wolf] },
  { id: '4', name: 'Логово Вожака', biome: 'Forest', width: 25, height: 25, enemyCount: 5, enemies: [MONSTERS.goblin_boss, MONSTERS.goblin] },
  { id: '5', name: 'Священная роща', biome: 'Forest', width: 30, height: 30, enemyCount: 8, enemies: [MONSTERS.treant_boss, MONSTERS.wolf] },
  
  // Desert
  { id: '6', name: 'Песчаные дюны', biome: 'Desert', width: 40, height: 30, enemyCount: 15, enemies: [MONSTERS.scorpion] },
  { id: '7', name: 'Оазис (Торговец)', biome: 'Desert', width: 25, height: 25, enemyCount: 0, hasMerchant: true, enemies: [] },
  { id: '8', name: 'Гнездо червя', biome: 'Desert', width: 30, height: 30, enemyCount: 5, enemies: [MONSTERS.worm_boss, MONSTERS.scorpion] },
  { id: '9', name: 'Каньон разбойников', biome: 'Desert', width: 45, height: 35, enemyCount: 20, enemies: [MONSTERS.bandit, MONSTERS.scorpion] },
  { id: '10', name: 'Форт Бандитов', biome: 'Desert', width: 35, height: 35, enemyCount: 10, enemies: [MONSTERS.bandit_boss, MONSTERS.bandit] },

  // Dark Forest
  { id: '11', name: 'Мрачные тропы', biome: 'DarkForest', width: 40, height: 40, enemyCount: 18, enemies: [MONSTERS.dark_spirit, MONSTERS.werewolf] },
  { id: '12', name: 'Заброшенная хижина (Торговец)', biome: 'DarkForest', width: 25, height: 25, enemyCount: 0, hasMerchant: true, enemies: [], specialNpcs: [{ id: 'npc_brother', name: 'Брат Архивариуса', color: '#38bdf8', dialogText: ['О, ты принес диск?', 'Следующая - "Осколок вечности", у Голема в Шахтах.', 'Передай Осколок нашему Связному в Городе!'] }] },
  { id: '13', name: 'Обитель Охотника', biome: 'DarkForest', width: 35, height: 35, enemyCount: 8, enemies: [MONSTERS.shadow_boss, MONSTERS.dark_spirit] },
  { id: '14', name: 'Проклятое болото', biome: 'DarkForest', width: 50, height: 50, enemyCount: 25, enemies: [MONSTERS.dark_spirit, MONSTERS.werewolf] },
  { id: '15', name: 'Хижина Ведьмы', biome: 'DarkForest', width: 30, height: 30, enemyCount: 6, enemies: [MONSTERS.witch_boss, MONSTERS.werewolf] },

  // Mines
  { id: '16', name: 'Верхние штольни', biome: 'Mines', width: 45, height: 45, enemyCount: 22, enemies: [MONSTERS.skeleton, MONSTERS.gargoyle] },
  { id: '17', name: 'Лагерь выживших (Торговец)', biome: 'Mines', width: 25, height: 25, enemyCount: 0, hasMerchant: true, enemies: [] },
  { id: '18', name: 'Оскверненный алтарь', biome: 'Mines', width: 40, height: 40, enemyCount: 12, enemies: [MONSTERS.abbot_boss, MONSTERS.skeleton] },
  { id: '19', name: 'Глубинные разработки', biome: 'Mines', width: 60, height: 60, enemyCount: 30, enemies: [MONSTERS.skeleton, MONSTERS.gargoyle] },
  { id: '20', name: 'Зал Каменного Стража', biome: 'Mines', width: 35, height: 35, enemyCount: 8, enemies: [MONSTERS.golem_boss, MONSTERS.gargoyle] },

  // Red Sands
  { id: '21', name: 'Кипящие пустоши', biome: 'RedSands', width: 50, height: 50, enemyCount: 28, enemies: [MONSTERS.fire_elemental, MONSTERS.cultist] },
  { id: '22', name: 'Укрытие отшельника (Торговец)', biome: 'RedSands', width: 30, height: 30, enemyCount: 0, hasMerchant: true, enemies: [] },
  { id: '23', name: 'Кратер Ифрита', biome: 'RedSands', width: 45, height: 45, enemyCount: 15, enemies: [MONSTERS.ifrit_boss, MONSTERS.fire_elemental] },
  { id: '24', name: 'Пик вулкана', biome: 'RedSands', width: 65, height: 65, enemyCount: 40, enemies: [MONSTERS.fire_elemental, MONSTERS.cultist] },
  { id: '25', name: 'Логово Багрового Дракона', biome: 'RedSands', width: 40, height: 40, enemyCount: 10, enemies: [MONSTERS.dragon_boss, MONSTERS.cultist] },

  // Ice
  { id: '26', name: 'Морозные перевалы', biome: 'Ice', width: 55, height: 55, enemyCount: 30, enemies: [MONSTERS.frost_wolf, MONSTERS.ice_troll] },
  { id: '27', name: 'Ледяная пещера (Торговец)', biome: 'Ice', width: 25, height: 25, enemyCount: 0, hasMerchant: true, enemies: [] },
  { id: '28', name: 'Обитель Йети', biome: 'Ice', width: 40, height: 40, enemyCount: 15, enemies: [MONSTERS.yeti_boss, MONSTERS.ice_troll] },
  { id: '29', name: 'Замерзшее озеро', biome: 'Ice', width: 60, height: 60, enemyCount: 35, enemies: [MONSTERS.frost_wolf, MONSTERS.ice_troll] },
  { id: '30', name: 'Пик Ледяного Змея', biome: 'Ice', width: 50, height: 50, enemyCount: 12, enemies: [MONSTERS.frost_dragon_boss, MONSTERS.ice_troll] },

  // City
  { id: '31', name: 'Трущобы Отступников', biome: 'City', width: 45, height: 45, enemyCount: 25, enemies: [MONSTERS.assassin] },
  { id: '32', name: 'Центральная площадь (Торговец)', biome: 'City', width: 35, height: 35, enemyCount: 0, hasMerchant: true, enemies: [], specialNpcs: [{ id: 'npc_contact', name: 'Связной Ордена', color: '#fbbf24', dialogText: ['Ты принес Осколок Вечности?', 'Отлично, реликвии почти собраны.', 'Убей Некроманта в Замке и мы спасем этот мир!'] }] },
  { id: '33', name: 'Башня Алхимика', biome: 'City', width: 40, height: 40, enemyCount: 15, enemies: [MONSTERS.mad_alchemist, MONSTERS.city_guard] },
  { id: '34', name: 'Мрачные улицы', biome: 'City', width: 55, height: 55, enemyCount: 30, enemies: [MONSTERS.city_guard, MONSTERS.assassin] },
  { id: '35', name: 'Гнездо Грифона', biome: 'City', width: 45, height: 45, enemyCount: 10, enemies: [MONSTERS.griffin_boss, MONSTERS.city_guard] },

  // Castle
  { id: '36', name: 'Врата Замка', biome: 'Castle', width: 60, height: 60, enemyCount: 40, enemies: [MONSTERS.royal_guard, MONSTERS.dark_knight] },
  { id: '37', name: 'Оружейная (Торговец)', biome: 'Castle', width: 30, height: 30, enemyCount: 0, hasMerchant: true, enemies: [] },
  { id: '38', name: 'Зал Некроманта', biome: 'Castle', width: 45, height: 45, enemyCount: 20, enemies: [MONSTERS.necromancer_boss, MONSTERS.dark_knight] },
  { id: '39', name: 'Тронный зал', biome: 'Castle', width: 70, height: 70, enemyCount: 50, enemies: [MONSTERS.royal_guard, MONSTERS.dark_knight] },
  { id: '40', name: 'Королевский чертог', biome: 'Castle', width: 50, height: 50, enemyCount: 15, enemies: [MONSTERS.fallen_king_boss, MONSTERS.royal_guard] },
  { id: '41', name: 'Зал Орденских Тайн', biome: 'Castle', width: 20, height: 20, enemyCount: 0, hasMerchant: false, enemies: [] },
];
