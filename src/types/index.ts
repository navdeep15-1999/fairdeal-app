/** Bundled asset id returned by require(). */
type ImageSourcePropType = number;

import type { HeaderThemeKey } from '@/theme';

export type Product = {
  id: string;
  name: string;
  brand: string;
  image: ImageSourcePropType;
  /** Pack descriptor shown on the card, e.g. "Pack of 24 | 250 ml". */
  pack: string;
  unitsPerPack: number;
  mrp: number;
  price: number;
  categoryId: string;
  tags?: ProductTag[];
  /** Retailer margin in percent; Fairdeal's core promise. */
  margin?: number;
  rating?: number;
  ratingCount?: number;
  /** Quantity slabs: buy `minQty` or more packs to get `price` each. */
  slabs?: { minQty: number; price: number }[];
  stockLeft?: number;
};

export type ProductTag = 'bestseller' | 'priceDrop' | 'new' | 'highMargin' | 'trending' | 'limited';

export type Category = {
  id: string;
  name: string;
  image: ImageSourcePropType;
  tint: string;
};

export type TopTab = {
  id: string;
  label: string;
  symbol: string;
  theme: HeaderThemeKey;
};

export type Banner = {
  id: string;
  kicker?: string;
  title: string;
  subtitle: string;
  cta: string;
  colors: [string, string];
  ink: string;
  image: ImageSourcePropType;
  badge?: string;
};

export type Location = {
  id: string;
  area: string;
  city: string;
  pin: string;
  eta: number;
  /** Local signal that drives a location-only section. */
  signal: 'coldWave' | 'poorAqi' | 'weddingSeason' | 'none';
  trendingIds: string[];
};

export type UserSegment = 'new' | 'repeatKirana' | 'repeatTeaStall';

export type CartLine = { productId: string; qty: number };

export type PastOrder = {
  id: string;
  placedOn: string;
  status: 'delivered' | 'onTheWay' | 'processing' | 'cancelled';
  lines: CartLine[];
  total: number;
  savings: number;
};

export type Persona = {
  id: UserSegment;
  ownerName: string;
  storeName: string;
  storeType: string;
  avatarInitials: string;
  avatarColor: string;
  defaultLocationId: string;
  ordersPlaced: number;
  wallet: number;
  credit?: { limit: number; used: number; dueInDays: number };
  tier?: { name: string; progress: number; nextReward: string };
  /** Items sitting in an unfinished cart from a previous session. */
  draftCart?: { savedAgo: string; lines: CartLine[] };
  /** A predicted restock basket built from the user's order rhythm. */
  smartCart?: { title: string; subtitle: string; cadence: string; lines: CartLine[] };
  becauseYouBought?: { anchorId: string; productIds: string[] };
  frequentIds?: string[];
  pastOrders: PastOrder[];
};

/** Every section the home screen knows how to draw. */
export type SectionType =
  | 'heroCarousel'
  | 'resumeCart'
  | 'smartCart'
  | 'buyAgain'
  | 'creditLine'
  | 'welcomeOffer'
  | 'howItWorks'
  | 'starterKits'
  | 'milestone'
  | 'shopByCategory'
  | 'dealOfDay'
  | 'trendingNearYou'
  | 'localSignal'
  | 'productRail'
  | 'becauseYouBought'
  | 'brandSpotlight'
  | 'collections'
  | 'priceDrop'
  | 'luckyDraw'
  | 'frequentlyBought'
  | 'footer';

export type SectionConfig = {
  key: string;
  type: SectionType;
  /** Higher priority renders higher on the page. */
  priority: number;
  props?: Record<string, unknown>;
};
