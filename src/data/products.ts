import type { Product } from '@/types';

import { productImages as img } from './images';

/**
 * Static wholesale catalogue. Prices are per pack (case) as a kirana owner buys them.
 * `price` < `mrp` reflects the wholesale rate; margin is what the retailer keeps.
 */
export const products: Product[] = [
  // Biscuits
  { id: 'p-parleg', name: 'Parle-G Original Glucose Biscuits', brand: 'Parle', image: img.parleg, pack: 'Pack of 48 | 65 g', unitsPerPack: 48, mrp: 480, price: 412, categoryId: 'biscuits', tags: ['bestseller'], margin: 14, rating: 4.8, ratingCount: 12840, slabs: [{ minQty: 1, price: 412 }, { minQty: 5, price: 404 }, { minQty: 10, price: 396 }] },
  { id: 'p-goodday', name: 'Britannia Good Day Cashew Cookies', brand: 'Britannia', image: img.goodday, pack: 'Pack of 24 | 100 g', unitsPerPack: 24, mrp: 720, price: 618, categoryId: 'biscuits', tags: ['priceDrop'], margin: 16, rating: 4.6, ratingCount: 5320 },
  { id: 'p-marie', name: 'Britannia Marie Gold Biscuits', brand: 'Britannia', image: img.marie, pack: 'Pack of 36 | 120 g', unitsPerPack: 36, mrp: 1080, price: 936, categoryId: 'biscuits', margin: 13, rating: 4.5, ratingCount: 3110 },
  { id: 'p-hideseek', name: 'Parle Hide & Seek Choco Chip', brand: 'Parle', image: img.hideseek, pack: 'Pack of 24 | 100 g', unitsPerPack: 24, mrp: 960, price: 802, categoryId: 'biscuits', tags: ['highMargin'], margin: 19, rating: 4.7, ratingCount: 4410 },
  { id: 'p-oreo', name: 'Cadbury Oreo Vanilla Creme Biscuit', brand: 'Cadbury', image: img.oreo, pack: 'Pack of 24 | 120 g', unitsPerPack: 24, mrp: 840, price: 724, categoryId: 'biscuits', tags: ['trending'], margin: 15, rating: 4.6, ratingCount: 2980 },
  { id: 'p-darkfantasy', name: 'Sunfeast Dark Fantasy Bourbon', brand: 'Sunfeast', image: img.darkfantasy, pack: 'Pack of 24 | 150 g', unitsPerPack: 24, mrp: 960, price: 788, categoryId: 'biscuits', tags: ['highMargin'], margin: 20, rating: 4.5, ratingCount: 1870 },

  // Instant food
  { id: 'p-maggi', name: 'Maggi 2-Minute Masala Noodles', brand: 'Nestlé', image: img.maggi, pack: 'Pack of 96 | 70 g', unitsPerPack: 96, mrp: 1440, price: 1296, categoryId: 'instant', tags: ['bestseller'], margin: 11, rating: 4.9, ratingCount: 22010, slabs: [{ minQty: 1, price: 1296 }, { minQty: 3, price: 1278 }, { minQty: 6, price: 1260 }] },
  { id: 'p-yippee', name: 'Sunfeast YiPPee! Magic Masala Noodles', brand: 'Sunfeast', image: img.yippee, pack: 'Pack of 60 | 65 g', unitsPerPack: 60, mrp: 900, price: 762, categoryId: 'instant', tags: ['highMargin'], margin: 18, rating: 4.4, ratingCount: 2210 },
  { id: 'p-kissan', name: 'Kissan Fresh Tomato Ketchup', brand: 'Kissan', image: img.kissan, pack: 'Pack of 12 | 950 g', unitsPerPack: 12, mrp: 1740, price: 1488, categoryId: 'instant', margin: 15, rating: 4.6, ratingCount: 1540 },

  // Snacks
  { id: 'p-kurkure', name: 'Kurkure Masala Munch', brand: 'PepsiCo', image: img.kurkure, pack: 'Pack of 40 | 75 g', unitsPerPack: 40, mrp: 800, price: 692, categoryId: 'snacks', tags: ['bestseller', 'trending'], margin: 14, rating: 4.7, ratingCount: 9870 },
  { id: 'p-lays', name: "Lay's India's Magic Masala Chips", brand: 'PepsiCo', image: img.lays, pack: 'Pack of 48 | 52 g', unitsPerPack: 48, mrp: 960, price: 828, categoryId: 'snacks', tags: ['trending'], margin: 14, rating: 4.7, ratingCount: 7650 },
  { id: 'p-bhujia', name: "Haldiram's Bhujia Sev", brand: "Haldiram's", image: img.bhujia, pack: 'Pack of 20 | 200 g', unitsPerPack: 20, mrp: 1100, price: 924, categoryId: 'snacks', tags: ['highMargin'], margin: 17, rating: 4.8, ratingCount: 6100 },
  { id: 'p-alubhujia', name: "Haldiram's Aloo Bhujia", brand: "Haldiram's", image: img.alubhujia, pack: 'Pack of 20 | 200 g', unitsPerPack: 20, mrp: 1100, price: 935, categoryId: 'snacks', tags: ['priceDrop'], margin: 15, rating: 4.7, ratingCount: 4320 },

  // Beverages
  { id: 'p-coke', name: 'Coca-Cola Original Taste', brand: 'Coca-Cola', image: img.coke, pack: 'Pack of 24 | 300 ml', unitsPerPack: 24, mrp: 960, price: 804, categoryId: 'beverages', tags: ['bestseller'], margin: 16, rating: 4.7, ratingCount: 8800, slabs: [{ minQty: 1, price: 804 }, { minQty: 4, price: 790 }, { minQty: 8, price: 776 }] },
  { id: 'p-thumsup', name: 'Thums Up Strong Cola', brand: 'Coca-Cola', image: img.thumsup, pack: 'Pack of 24 | 300 ml', unitsPerPack: 24, mrp: 960, price: 798, categoryId: 'beverages', tags: ['trending'], margin: 17, rating: 4.8, ratingCount: 7310 },
  { id: 'p-sprite', name: 'Sprite Lime Flavoured Drink', brand: 'Coca-Cola', image: img.sprite, pack: 'Pack of 24 | 300 ml', unitsPerPack: 24, mrp: 960, price: 810, categoryId: 'beverages', margin: 16, rating: 4.6, ratingCount: 4120 },
  { id: 'p-mountaindew', name: 'Mountain Dew Citrus Rush', brand: 'PepsiCo', image: img.mountaindew, pack: 'Pack of 24 | 250 ml', unitsPerPack: 24, mrp: 480, price: 398, categoryId: 'beverages', tags: ['priceDrop'], margin: 17, rating: 4.5, ratingCount: 2650 },
  { id: 'p-frooti', name: 'Frooti Mango Drink', brand: 'Parle Agro', image: img.frooti, pack: 'Pack of 40 | 125 ml', unitsPerPack: 40, mrp: 400, price: 336, categoryId: 'beverages', tags: ['highMargin'], margin: 19, rating: 4.7, ratingCount: 5600 },
  { id: 'p-redbull', name: 'Red Bull Energy Drink', brand: 'Red Bull', image: img.redbull, pack: 'Pack of 24 | 250 ml', unitsPerPack: 24, mrp: 3000, price: 2370, categoryId: 'beverages', tags: ['trending'], margin: 21, rating: 4.8, ratingCount: 3340 },
  { id: 'p-bisleri', name: 'Bisleri Packaged Drinking Water', brand: 'Bisleri', image: img.bisleri, pack: 'Pack of 12 | 1 L', unitsPerPack: 12, mrp: 240, price: 192, categoryId: 'beverages', tags: ['bestseller'], margin: 20, rating: 4.6, ratingCount: 9900 },

  // Tea & coffee
  { id: 'p-nescafe', name: 'Nescafé Classic Instant Coffee', brand: 'Nestlé', image: img.nescafe, pack: 'Pack of 6 | 100 g', unitsPerPack: 6, mrp: 2100, price: 1806, categoryId: 'tea', tags: ['trending'], margin: 14, rating: 4.7, ratingCount: 2300 },
  { id: 'p-bru', name: 'Bru Instant Coffee', brand: 'Bru', image: img.bru, pack: 'Pack of 12 | 50 g', unitsPerPack: 12, mrp: 1500, price: 1242, categoryId: 'tea', tags: ['highMargin'], margin: 17, rating: 4.5, ratingCount: 1980 },
  { id: 'p-horlicks', name: 'Horlicks Classic Malt', brand: 'Horlicks', image: img.horlicks, pack: 'Pack of 6 | 500 g', unitsPerPack: 6, mrp: 1650, price: 1452, categoryId: 'tea', margin: 12, rating: 4.6, ratingCount: 1450 },
  { id: 'p-bournvita', name: 'Cadbury Bournvita Health Drink', brand: 'Cadbury', image: img.bournvita, pack: 'Pack of 6 | 500 g', unitsPerPack: 6, mrp: 1500, price: 1302, categoryId: 'tea', tags: ['priceDrop'], margin: 13, rating: 4.7, ratingCount: 3200 },

  // Staples
  { id: 'p-aashirvaad', name: 'Aashirvaad Shudh Chakki Atta', brand: 'Aashirvaad', image: img.aashirvaad, pack: 'Pack of 4 | 10 kg', unitsPerPack: 4, mrp: 2200, price: 1928, categoryId: 'staples', tags: ['bestseller'], margin: 12, rating: 4.8, ratingCount: 6750 },
  { id: 'p-tatasalt', name: 'Tata Salt Vacuum Evaporated', brand: 'Tata', image: img.tata_salt, pack: 'Pack of 25 | 1 kg', unitsPerPack: 25, mrp: 700, price: 612, categoryId: 'staples', tags: ['bestseller'], margin: 12, rating: 4.9, ratingCount: 10200 },
  { id: 'p-sugar', name: 'Madhur Pure Refined Sugar', brand: 'Madhur', image: img.sugar, pack: 'Pack of 10 | 1 kg', unitsPerPack: 10, mrp: 600, price: 498, categoryId: 'staples', margin: 9, rating: 4.5, ratingCount: 2400 },
  { id: 'p-saffola', name: 'Saffola Gold Refined Oil', brand: 'Saffola', image: img.saffola, pack: 'Pack of 6 | 1 L', unitsPerPack: 6, mrp: 1350, price: 1146, categoryId: 'staples', tags: ['priceDrop'], margin: 13, rating: 4.6, ratingCount: 2100 },
  { id: 'p-amulbutter', name: 'Amul Pasteurised Butter', brand: 'Amul', image: img.amul_butter, pack: 'Pack of 20 | 100 g', unitsPerPack: 20, mrp: 1160, price: 1060, categoryId: 'staples', tags: ['bestseller'], margin: 8, rating: 4.9, ratingCount: 8400 },
  { id: 'p-mdh', name: 'MDH Garam Masala', brand: 'MDH', image: img.mdh, pack: 'Pack of 20 | 100 g', unitsPerPack: 20, mrp: 1700, price: 1394, categoryId: 'staples', tags: ['highMargin'], margin: 18, rating: 4.7, ratingCount: 1900 },

  // Chocolates
  { id: 'p-dairymilk', name: 'Cadbury Dairy Milk Chocolate', brand: 'Cadbury', image: img.dairymilk, pack: 'Pack of 36 | 24 g', unitsPerPack: 36, mrp: 1080, price: 918, categoryId: 'chocolates', tags: ['bestseller'], margin: 15, rating: 4.9, ratingCount: 11800 },
  { id: 'p-kitkat', name: 'Nestlé KitKat 2 Finger Wafer', brand: 'Nestlé', image: img.kitkat, pack: 'Pack of 36 | 13 g', unitsPerPack: 36, mrp: 720, price: 612, categoryId: 'chocolates', tags: ['trending'], margin: 15, rating: 4.7, ratingCount: 4100 },
  { id: 'p-fivestar', name: 'Cadbury 5 Star Chocolate Bar', brand: 'Cadbury', image: img.fivestar, pack: 'Pack of 40 | 22 g', unitsPerPack: 40, mrp: 800, price: 676, categoryId: 'chocolates', margin: 15, rating: 4.6, ratingCount: 2750 },
  { id: 'p-munch', name: 'Nestlé Munch Crunchy Wafer', brand: 'Nestlé', image: img.munch, pack: 'Pack of 48 | 9 g', unitsPerPack: 48, mrp: 480, price: 398, categoryId: 'chocolates', tags: ['highMargin'], margin: 17, rating: 4.6, ratingCount: 3500 },
  { id: 'p-mentos', name: 'Mentos Mint Chewy Dragees', brand: 'Perfetti', image: img.mentos, pack: 'Pack of 40 | 37 g', unitsPerPack: 40, mrp: 400, price: 328, categoryId: 'chocolates', tags: ['priceDrop'], margin: 18, rating: 4.5, ratingCount: 2050 },

  // Personal care
  { id: 'p-dettol', name: 'Dettol Original Bathing Soap', brand: 'Dettol', image: img.dettol, pack: 'Pack of 24 | 125 g', unitsPerPack: 24, mrp: 1584, price: 1332, categoryId: 'care', tags: ['bestseller'], margin: 16, rating: 4.8, ratingCount: 5200 },
  { id: 'p-lifebuoy', name: 'Lifebuoy Total 10 Soap', brand: 'Lifebuoy', image: img.lifebuoy, pack: 'Pack of 36 | 100 g', unitsPerPack: 36, mrp: 1440, price: 1188, categoryId: 'care', tags: ['highMargin'], margin: 17, rating: 4.6, ratingCount: 3900 },
  { id: 'p-dove', name: 'Dove Cream Beauty Bathing Bar', brand: 'Dove', image: img.dove, pack: 'Pack of 12 | 100 g', unitsPerPack: 12, mrp: 768, price: 652, categoryId: 'care', margin: 15, rating: 4.7, ratingCount: 2600 },
  { id: 'p-parachute', name: 'Parachute Pure Coconut Oil', brand: 'Parachute', image: img.parachute, pack: 'Pack of 12 | 250 ml', unitsPerPack: 12, mrp: 1500, price: 1290, categoryId: 'care', tags: ['bestseller'], margin: 14, rating: 4.8, ratingCount: 4800 },
  { id: 'p-vaseline', name: 'Vaseline Aloe Soothe Body Lotion', brand: 'Vaseline', image: img.vaseline, pack: 'Pack of 6 | 400 ml', unitsPerPack: 6, mrp: 2394, price: 1918, categoryId: 'care', tags: ['trending'], margin: 20, rating: 4.6, ratingCount: 1700 },
  { id: 'p-ponds', name: "Pond's Cold Cream", brand: "Pond's", image: img.pondscream, pack: 'Pack of 12 | 100 ml', unitsPerPack: 12, mrp: 2280, price: 1846, categoryId: 'care', tags: ['trending'], margin: 19, rating: 4.6, ratingCount: 1400 },
  { id: 'p-chyawan', name: 'Dabur Chyawanprash', brand: 'Dabur', image: img.chyawanprash, pack: 'Pack of 6 | 1 kg', unitsPerPack: 6, mrp: 2850, price: 2394, categoryId: 'care', tags: ['trending'], margin: 16, rating: 4.7, ratingCount: 2100 },
  { id: 'p-honey', name: 'Dabur Honey 100% Pure', brand: 'Dabur', image: img.honey, pack: 'Pack of 12 | 250 g', unitsPerPack: 12, mrp: 1980, price: 1662, categoryId: 'care', tags: ['priceDrop'], margin: 16, rating: 4.6, ratingCount: 1600 },

  // Home care
  { id: 'p-surf', name: 'Surf Excel Easy Wash Detergent', brand: 'Surf Excel', image: img.surf, pack: 'Pack of 12 | 1 kg', unitsPerPack: 12, mrp: 1680, price: 1452, categoryId: 'homecare', tags: ['bestseller'], margin: 14, rating: 4.7, ratingCount: 3800 },
  { id: 'p-vim', name: 'Vim Lemon Dishwash Bar', brand: 'Vim', image: img.vim, pack: 'Pack of 36 | 135 g', unitsPerPack: 36, mrp: 540, price: 466, categoryId: 'homecare', tags: ['priceDrop'], margin: 14, rating: 4.6, ratingCount: 2700 },
  { id: 'p-harpic', name: 'Harpic Power Plus Toilet Cleaner', brand: 'Harpic', image: img.harpic, pack: 'Pack of 12 | 500 ml', unitsPerPack: 12, mrp: 1236, price: 1032, categoryId: 'homecare', tags: ['highMargin'], margin: 17, rating: 4.7, ratingCount: 2300 },
];

const byId = new Map(products.map((p) => [p.id, p]));

export const getProduct = (id: string): Product => {
  const product = byId.get(id);
  if (!product) throw new Error(`Unknown product ${id}`);
  return product;
};

export const getProducts = (ids: string[]): Product[] => ids.map(getProduct);

export const productsByTag = (tag: NonNullable<Product['tags']>[number]) =>
  products.filter((p) => p.tags?.includes(tag));

export const productsByCategory = (categoryId: string) =>
  products.filter((p) => p.categoryId === categoryId);
