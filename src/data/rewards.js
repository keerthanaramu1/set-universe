export const EXPLORER_LEVELS = [
  { level: 1, title: 'Starlight Novice', minPoints: 0, icon: '🌱' },
  { level: 2, title: 'Garden Sorter', minPoints: 120, icon: '🌿' },
  { level: 3, title: 'Box Keeper', minPoints: 260, icon: '🗝️' },
  { level: 4, title: 'Symbol Decoder', minPoints: 420, icon: '💎' },
  { level: 5, title: 'Venn Navigator', minPoints: 600, icon: '🌀' },
  { level: 6, title: 'Operation Wizard', minPoints: 820, icon: '👑' },
  { level: 7, title: 'Set Detective', minPoints: 1080, icon: '🕵️' },
  { level: 8, title: 'Set Universe Master', minPoints: 1350, icon: '🌟' },
];

export function getLevelInfo(points) {
  let current = EXPLORER_LEVELS[0];
  let next = EXPLORER_LEVELS[1] || null;
  for (let i = 0; i < EXPLORER_LEVELS.length; i += 1) {
    if (points >= EXPLORER_LEVELS[i].minPoints) {
      current = EXPLORER_LEVELS[i];
      next = EXPLORER_LEVELS[i + 1] || null;
    }
  }
  const progress = next
    ? Math.min(100, Math.round(((points - current.minPoints) / (next.minPoints - current.minPoints)) * 100))
    : 100;
  return { current, next, progress };
}

export const TREASURES = [
  {
    id: 'treasure-1',
    worldId: 1,
    name: 'First Treasure Chest',
    icon: '🧰',
    type: 'Treasure Chest',
    rarity: 'Common Magic',
    color: '#56C785',
    description: 'Earned by completing World 1: The Beginner\'s Garden.',
  },
  {
    id: 'treasure-2',
    worldId: 2,
    name: 'Golden Key',
    icon: '🗝️',
    type: 'Magic Key',
    rarity: 'Rare Magic',
    color: '#FFA64D',
    description: 'Earned by mastering set types in World 2: The Kingdom of Set Types.',
  },
  {
    id: 'treasure-3',
    worldId: 3,
    name: 'Crystal Diamond',
    icon: '💎',
    type: 'Enchanted Gem',
    rarity: 'Rare Magic',
    color: '#55C9F3',
    description: 'Earned by unlocking all doors in World 3: The Secret Symbols Cave.',
  },
  {
    id: 'treasure-4',
    worldId: 4,
    name: 'Venn Valley Treasure',
    icon: '🔮',
    type: 'Portal Orb',
    rarity: 'Epic Magic',
    color: '#42D6C1',
    description: 'Earned by solving overlapping circles in World 4: The Venn Diagram Valley.',
  },
  {
    id: 'treasure-5',
    worldId: 5,
    name: 'Magical Operation Crown',
    icon: '👑',
    type: 'Royal Crown',
    rarity: 'Epic Magic',
    color: '#D946EF',
    description: 'Earned by completing all 4 zones in World 5: The Operation Adventure.',
  },
  {
    id: 'treasure-6',
    worldId: 6,
    name: 'Detective Badge',
    icon: '🕵️',
    type: 'Secret Badge',
    rarity: 'Legendary',
    color: '#22D3EE',
    description: 'Earned by cracking word problems in World 6: The Mystery Detective City.',
  },
  {
    id: 'treasure-7',
    worldId: 7,
    name: 'Set Universe Master Crown',
    icon: '🏆',
    type: 'Grand Trophy',
    rarity: 'Mythic',
    color: '#FFD65A',
    description: 'Earned by conquering World 7: The Ultimate Treasure Castle!',
  },
];

export const ACCESSORIES = [
  { id: 'none', name: 'Classic SETTI', icon: '✨', costStars: 0, unlockWorld: 0 },
  { id: 'leaf', name: 'Garden Sprout', icon: '🌿', costStars: 0, unlockWorld: 1 },
  { id: 'crown', name: 'Golden Crown', icon: '👑', costStars: 0, unlockWorld: 2 },
  { id: 'gem', name: 'Crystal Star', icon: '💎', costStars: 0, unlockWorld: 3 },
  { id: 'halo', name: 'Venn Aura', icon: '🫧', costStars: 0, unlockWorld: 4 },
  { id: 'wand', name: 'Magic Hat', icon: '🎩', costStars: 0, unlockWorld: 5 },
  { id: 'sherlock', name: 'Detective Lens', icon: '🔍', costStars: 0, unlockWorld: 6 },
  { id: 'trophy', name: 'Master Spark', icon: '🌟', costStars: 0, unlockWorld: 7 },
];

export const BADGES = [
  {
    id: 'first-step',
    title: 'First Steps',
    icon: '🚀',
    description: 'Complete your very first lesson concept.',
    check: (state) => Object.values(state.worldProgress).some((wp) => wp.completedSteps.includes('concept')),
  },
  {
    id: 'garden-hero',
    title: 'Garden Sorter',
    icon: '🌻',
    description: 'Complete World 1: The Beginner\'s Garden.',
    check: (state) => state.completedWorlds.includes(1),
  },
  {
    id: 'type-tamer',
    title: 'Type Master',
    icon: '📦',
    description: 'Complete World 2: The Kingdom of Set Types.',
    check: (state) => state.completedWorlds.includes(2),
  },
  {
    id: 'symbol-decoder',
    title: 'Symbol Decoder',
    icon: '🔑',
    description: 'Complete World 3: The Secret Symbols Cave.',
    check: (state) => state.completedWorlds.includes(3),
  },
  {
    id: 'venn-artist',
    title: 'Venn Architect',
    icon: '🎯',
    description: 'Complete World 4: The Venn Diagram Valley.',
    check: (state) => state.completedWorlds.includes(4),
  },
  {
    id: 'operation-wizard',
    title: 'Operation Wizard',
    icon: '⚡',
    description: 'Complete all 4 zones in World 5.',
    check: (state) => state.completedWorlds.includes(5),
  },
  {
    id: 'city-detective',
    title: 'Mystery Solver',
    icon: '🕵️',
    description: 'Complete World 6: The Mystery Detective City.',
    check: (state) => state.completedWorlds.includes(6),
  },
  {
    id: 'star-collector',
    title: 'Star Collector',
    icon: '⭐',
    description: 'Earn 10 or more stars across your journey.',
    check: (state) => state.stars >= 10,
  },
  {
    id: 'coin-keeper',
    title: 'Treasure Hoarder',
    icon: '🪙',
    description: 'Collect 200 or more magical coins.',
    check: (state) => state.coins >= 200,
  },
  {
    id: 'universe-master',
    title: 'Set Universe Master',
    icon: '👑',
    description: 'Complete World 7 and unlock your Master Certificate!',
    check: (state) => state.completedWorlds.includes(7),
  },
];

