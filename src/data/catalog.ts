import type { Banner, Category, TopTab } from '@/types';

import { productImages as img } from './images';

export const categories: Category[] = [
  { id: 'beverages', name: 'Cold Drinks & Juices', image: img.coke, tint: '#E3F4EC' },
  { id: 'snacks', name: 'Namkeen & Chips', image: img.kurkure, tint: '#FFF1DA' },
  { id: 'biscuits', name: 'Biscuits & Cookies', image: img.parleg, tint: '#FFF6D6' },
  { id: 'instant', name: 'Instant Food', image: img.maggi, tint: '#FFEDE1' },
  { id: 'chocolates', name: 'Chocolates & Toffees', image: img.dairymilk, tint: '#F2EAFF' },
  { id: 'tea', name: 'Tea, Coffee & Health', image: img.nescafe, tint: '#F6EDE6' },
  { id: 'staples', name: 'Atta, Oil & Masala', image: img.aashirvaad, tint: '#FFF4E2' },
  { id: 'care', name: 'Personal Care', image: img.dettol, tint: '#E6F3FF' },
  { id: 'homecare', name: 'Cleaning Essentials', image: img.surf, tint: '#E5F0FF' },
];

export const getCategory = (id: string) => categories.find((c) => c.id === id) ?? categories[0];

export const topTabs: TopTab[] = [
  { id: 'all', label: 'All', symbol: 'square.grid.2x2.fill', theme: 'all' },
  { id: 'winter', label: 'Winter', symbol: 'snowflake', theme: 'winter' },
  { id: 'wedding', label: 'Shaadi', symbol: 'sparkles', theme: 'wedding' },
  { id: 'snacks', label: 'Snacks', symbol: 'popcorn.fill', theme: 'snacks' },
  { id: 'beverages', label: 'Drinks', symbol: 'cup.and.saucer.fill', theme: 'beverages' },
  { id: 'care', label: 'Care', symbol: 'drop.fill', theme: 'care' },
  { id: 'home', label: 'Cleaning', symbol: 'bubbles.and.sparkles.fill', theme: 'home' },
];

/** Which product categories each top tab focuses on. */
export const tabCategoryMap: Record<string, string[]> = {
  winter: ['tea', 'care'],
  wedding: ['beverages', 'chocolates', 'snacks'],
  snacks: ['snacks', 'biscuits', 'instant'],
  beverages: ['beverages', 'tea'],
  care: ['care'],
  home: ['homecare'],
};

export const banners: Record<string, Banner> = {
  megaSale: { id: 'megaSale', kicker: 'MEGA WHOLESALE WEEK', title: 'Up to 25% off\non 500+ brands', subtitle: 'Extra ₹250 off above ₹5,000', cta: 'Shop the sale', colors: ['#1C7DFF', '#0849C4'], ink: '#FFFFFF', image: img.coke, badge: 'Ends Sunday' },
  welcome: { id: 'welcome', kicker: 'WELCOME TO FAIRDEAL', title: 'Flat ₹300 off\nyour first order', subtitle: 'Use code FIRST300 · min. ₹2,000', cta: 'Start shopping', colors: ['#7C3AED', '#3B1C8C'], ink: '#FFFFFF', image: img.dairymilk, badge: 'New store offer' },
  winter: { id: 'winter', kicker: 'COLD WAVE ALERT', title: 'Stock up on\nwinter bestsellers', subtitle: 'Chyawanprash, cold cream, coffee', cta: 'Explore', colors: ['#0E7490', '#083344'], ink: '#FFFFFF', image: img.chyawanprash },
  chai: { id: 'chai', kicker: 'FOR TEA STALLS', title: 'Your chai counter,\nrestocked in 60 min', subtitle: 'Biscuits, sugar & coffee at mandi rates', cta: 'Restock now', colors: ['#B45309', '#5A2A06'], ink: '#FFFFFF', image: img.parleg },
  margin: { id: 'margin', kicker: 'EARN MORE', title: 'High margin picks\nup to 21%', subtitle: 'Curated for kirana stores near you', cta: 'View picks', colors: ['#047857', '#022C22'], ink: '#FFFFFF', image: img.redbull },
  shaadi: { id: 'shaadi', kicker: 'SHAADI SEASON', title: 'Bulk packs for\nwedding orders', subtitle: 'Cold drinks, sweets & namkeen', cta: 'Shop bulk', colors: ['#BE185D', '#500724'], ink: '#FFFFFF', image: img.thumsup },
};

export const collections = [
  { id: 'c1', title: 'Winter Store', tint: ['#E0F2FE', '#BAE6FD'] as [string, string], image: img.chyawanprash },
  { id: 'c2', title: 'Shaadi Bulk', tint: ['#FCE7F3', '#FBCFE8'] as [string, string], image: img.thumsup },
  { id: 'c3', title: 'Chai Counter', tint: ['#FEF3C7', '#FDE68A'] as [string, string], image: img.parleg },
  { id: 'c4', title: 'Paan Corner', tint: ['#DCFCE7', '#BBF7D0'] as [string, string], image: img.mentos },
  { id: 'c5', title: 'Kids Treats', tint: ['#EDE9FE', '#DDD6FE'] as [string, string], image: img.kitkat },
  { id: 'c6', title: 'Daily Staples', tint: ['#FFEDD5', '#FED7AA'] as [string, string], image: img.aashirvaad },
];

export const brands = [
  { id: 'b-cadbury', name: 'Cadbury', offer: 'Up to 18% margin', colors: ['#5B21B6', '#3B0764'] as [string, string], productIds: ['p-dairymilk', 'p-fivestar', 'p-oreo', 'p-bournvita'] },
  { id: 'b-haldiram', name: "Haldiram's", offer: 'Buy 10, get 1 free', colors: ['#B91C1C', '#7F1D1D'] as [string, string], productIds: ['p-bhujia', 'p-alubhujia'] },
  { id: 'b-coke', name: 'Coca-Cola', offer: 'Extra 3% on 8+ cases', colors: ['#DC2626', '#991B1B'] as [string, string], productIds: ['p-coke', 'p-thumsup', 'p-sprite'] },
];

export const starterKits = [
  { id: 'k1', title: 'Kirana Starter Kit', items: 24, price: 18450, saving: 2310, productIds: ['p-parleg', 'p-maggi', 'p-tatasalt', 'p-aashirvaad'], colors: ['#EEF4FF', '#DCE7FF'] as [string, string] },
  { id: 'k2', title: 'Cold Drinks Corner', items: 12, price: 9680, saving: 1420, productIds: ['p-coke', 'p-thumsup', 'p-frooti', 'p-bisleri'], colors: ['#E8FAF2', '#C9F2DF'] as [string, string] },
  { id: 'k3', title: 'Snacks Wall', items: 16, price: 11240, saving: 1650, productIds: ['p-kurkure', 'p-lays', 'p-bhujia', 'p-hideseek'], colors: ['#FFF8E6', '#FFEDB8'] as [string, string] },
];

export const searchSuggestions = ['Parle-G', 'Maggi', 'Coca-Cola', 'Surf Excel', 'Tata Salt', 'Dairy Milk', 'Kurkure'];
