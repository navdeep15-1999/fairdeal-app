import type { Location } from '@/types';

export const locations: Location[] = [
  { id: 'loc-ggn', area: 'Sector 45, Gurugram', city: 'Gurugram', pin: '122003', eta: 45, signal: 'poorAqi', trendingIds: ['p-redbull', 'p-coke', 'p-vaseline', 'p-nescafe', 'p-kitkat', 'p-lays'] },
  { id: 'loc-noida', area: 'Sector 62, Noida', city: 'Noida', pin: '201309', eta: 38, signal: 'weddingSeason', trendingIds: ['p-thumsup', 'p-bhujia', 'p-dairymilk', 'p-bisleri', 'p-sprite', 'p-kurkure'] },
  { id: 'loc-delhi', area: 'Laxmi Nagar, Delhi', city: 'Delhi', pin: '110092', eta: 52, signal: 'coldWave', trendingIds: ['p-chyawan', 'p-horlicks', 'p-ponds', 'p-bru', 'p-honey', 'p-parleg'] },
];

export const getLocation = (id: string) => locations.find((l) => l.id === id) ?? locations[0];
