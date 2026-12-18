import type { Persona } from '@/types';

/**
 * Three demo users. Each one gets a different home screen: different sections,
 * different order and different data.
 */
export const personas: Persona[] = [
  {
    id: 'new',
    ownerName: 'Rohit Sharma',
    storeName: 'Sharma General Store',
    storeType: 'New kirana · joined today',
    avatarInitials: 'RS',
    avatarColor: '#7C3AED',
    defaultLocationId: 'loc-ggn',
    ordersPlaced: 0,
    wallet: 300,
    tier: { name: 'Starter', progress: 0, nextReward: '₹100 cashback on your 1st order' },
    pastOrders: [],
  },
  {
    id: 'repeatKirana',
    ownerName: 'Anil Gupta',
    storeName: 'Gupta Kirana & Daily Needs',
    storeType: 'Kirana · weekly buyer · 42 orders',
    avatarInitials: 'AG',
    avatarColor: '#0E6EFC',
    defaultLocationId: 'loc-noida',
    ordersPlaced: 42,
    wallet: 1240,
    credit: { limit: 75000, used: 28400, dueInDays: 6 },
    tier: { name: 'Gold Partner', progress: 0.72, nextReward: '2% extra margin at Platinum' },
    draftCart: {
      savedAgo: '2 hours ago',
      lines: [
        { productId: 'p-maggi', qty: 2 },
        { productId: 'p-surf', qty: 1 },
        { productId: 'p-dettol', qty: 2 },
        { productId: 'p-tatasalt', qty: 3 },
        { productId: 'p-kurkure', qty: 2 },
      ],
    },
    smartCart: {
      title: 'Your Saturday restock',
      subtitle: 'Built from your last 8 weekly orders',
      cadence: 'Every Saturday',
      lines: [
        { productId: 'p-parleg', qty: 4 },
        { productId: 'p-aashirvaad', qty: 2 },
        { productId: 'p-amulbutter', qty: 1 },
        { productId: 'p-coke', qty: 3 },
        { productId: 'p-dairymilk', qty: 2 },
        { productId: 'p-lifebuoy', qty: 1 },
        { productId: 'p-vim', qty: 2 },
        { productId: 'p-saffola', qty: 1 },
      ],
    },
    becauseYouBought: { anchorId: 'p-maggi', productIds: ['p-yippee', 'p-kissan', 'p-mdh', 'p-lays', 'p-kurkure'] },
    frequentIds: ['p-parleg', 'p-maggi', 'p-tatasalt', 'p-coke', 'p-dairymilk', 'p-surf', 'p-dettol', 'p-aashirvaad'],
    pastOrders: [
      { id: 'FD-48213', placedOn: '14 Dec, 6:42 PM', status: 'delivered', lines: [{ productId: 'p-parleg', qty: 4 }, { productId: 'p-coke', qty: 3 }, { productId: 'p-aashirvaad', qty: 2 }, { productId: 'p-dairymilk', qty: 2 }], total: 9874, savings: 1312 },
      { id: 'FD-47760', placedOn: '7 Dec, 10:15 AM', status: 'delivered', lines: [{ productId: 'p-maggi', qty: 2 }, { productId: 'p-surf', qty: 1 }, { productId: 'p-vim', qty: 2 }], total: 4976, savings: 588 },
      { id: 'FD-47102', placedOn: '30 Nov, 7:05 PM', status: 'delivered', lines: [{ productId: 'p-tatasalt', qty: 3 }, { productId: 'p-saffola', qty: 1 }, { productId: 'p-lifebuoy', qty: 1 }], total: 4170, savings: 501 },
    ],
  },
  {
    id: 'repeatTeaStall',
    ownerName: 'Meena Verma',
    storeName: 'Verma Chai & Snacks Corner',
    storeType: 'Tea stall · daily buyer · 118 orders',
    avatarInitials: 'MV',
    avatarColor: '#B45309',
    defaultLocationId: 'loc-delhi',
    ordersPlaced: 118,
    wallet: 640,
    credit: { limit: 20000, used: 14800, dueInDays: 2 },
    tier: { name: 'Silver Partner', progress: 0.38, nextReward: 'Free delivery on every order at Gold' },
    draftCart: {
      savedAgo: 'yesterday',
      lines: [
        { productId: 'p-bru', qty: 1 },
        { productId: 'p-marie', qty: 1 },
        { productId: 'p-sugar', qty: 2 },
      ],
    },
    smartCart: {
      title: 'Daily chai counter kit',
      subtitle: 'What you buy almost every morning',
      cadence: 'Daily, before 8 AM',
      lines: [
        { productId: 'p-sugar', qty: 2 },
        { productId: 'p-parleg', qty: 2 },
        { productId: 'p-marie', qty: 1 },
        { productId: 'p-bru', qty: 1 },
        { productId: 'p-goodday', qty: 1 },
        { productId: 'p-bisleri', qty: 2 },
      ],
    },
    becauseYouBought: { anchorId: 'p-parleg', productIds: ['p-marie', 'p-goodday', 'p-hideseek', 'p-darkfantasy', 'p-oreo'] },
    frequentIds: ['p-sugar', 'p-parleg', 'p-bru', 'p-marie', 'p-bisleri', 'p-goodday', 'p-mentos', 'p-maggi'],
    pastOrders: [
      { id: 'FD-48390', placedOn: 'Today, 7:12 AM', status: 'onTheWay', lines: [{ productId: 'p-sugar', qty: 2 }, { productId: 'p-parleg', qty: 2 }, { productId: 'p-bru', qty: 1 }], total: 3062, savings: 402 },
      { id: 'FD-48311', placedOn: 'Yesterday, 7:30 AM', status: 'delivered', lines: [{ productId: 'p-marie', qty: 1 }, { productId: 'p-goodday', qty: 1 }, { productId: 'p-bisleri', qty: 2 }], total: 1938, savings: 266 },
      { id: 'FD-48254', placedOn: '16 Dec, 7:05 AM', status: 'delivered', lines: [{ productId: 'p-sugar', qty: 2 }, { productId: 'p-mentos', qty: 1 }, { productId: 'p-maggi', qty: 1 }], total: 2620, savings: 330 },
    ],
  },
];

export const getPersona = (id: string) => personas.find((p) => p.id === id) ?? personas[0];
