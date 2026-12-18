import type { SectionConfig, UserSegment } from '@/types';

/**
 * Static "server-driven" home layouts, one per user segment.
 * Priority decides the order; the personalization engine adjusts it further
 * by location and by what the user left unfinished.
 */
export const homeLayouts: Record<UserSegment, SectionConfig[]> = {
  new: [
    { key: 'hero', type: 'heroCarousel', priority: 100, props: { bannerIds: ['welcome', 'megaSale', 'margin'] } },
    { key: 'welcome', type: 'welcomeOffer', priority: 95 },
    { key: 'how', type: 'howItWorks', priority: 90 },
    { key: 'cats', type: 'shopByCategory', priority: 85 },
    { key: 'kits', type: 'starterKits', priority: 80 },
    { key: 'milestone', type: 'milestone', priority: 75 },
    { key: 'bestsellers', type: 'productRail', priority: 70, props: { title: 'Bestsellers in kirana stores', subtitle: 'What 20,000+ retailers stock first', tag: 'bestseller' } },
    { key: 'deal', type: 'dealOfDay', priority: 65 },
    { key: 'trending', type: 'trendingNearYou', priority: 60 },
    { key: 'brands', type: 'brandSpotlight', priority: 50 },
    { key: 'collections', type: 'collections', priority: 45 },
    { key: 'margin', type: 'productRail', priority: 40, props: { title: 'High margin picks', subtitle: 'Earn up to 21% on every case', tag: 'highMargin', accent: 'mint' } },
    { key: 'footer', type: 'footer', priority: 0 },
  ],
  repeatKirana: [
    { key: 'resume', type: 'resumeCart', priority: 100 },
    { key: 'smart', type: 'smartCart', priority: 95 },
    { key: 'hero', type: 'heroCarousel', priority: 90, props: { bannerIds: ['megaSale', 'margin', 'shaadi'] } },
    { key: 'buyAgain', type: 'buyAgain', priority: 85 },
    { key: 'credit', type: 'creditLine', priority: 80 },
    { key: 'deal', type: 'dealOfDay', priority: 75 },
    { key: 'because', type: 'becauseYouBought', priority: 70 },
    { key: 'priceDrop', type: 'priceDrop', priority: 65 },
    { key: 'trending', type: 'trendingNearYou', priority: 60 },
    { key: 'frequent', type: 'frequentlyBought', priority: 55 },
    { key: 'cats', type: 'shopByCategory', priority: 50 },
    { key: 'margin', type: 'productRail', priority: 45, props: { title: 'Boost your margins', subtitle: 'Swap in these high margin SKUs', tag: 'highMargin', accent: 'mint' } },
    { key: 'brands', type: 'brandSpotlight', priority: 40 },
    { key: 'milestone', type: 'milestone', priority: 35 },
    { key: 'collections', type: 'collections', priority: 30 },
    { key: 'lucky', type: 'luckyDraw', priority: 20 },
    { key: 'footer', type: 'footer', priority: 0 },
  ],
  repeatTeaStall: [
    { key: 'smart', type: 'smartCart', priority: 100 },
    { key: 'buyAgain', type: 'buyAgain', priority: 95 },
    { key: 'hero', type: 'heroCarousel', priority: 90, props: { bannerIds: ['chai', 'winter', 'megaSale'] } },
    { key: 'resume', type: 'resumeCart', priority: 85 },
    { key: 'credit', type: 'creditLine', priority: 82 },
    { key: 'because', type: 'becauseYouBought', priority: 78 },
    { key: 'milestone', type: 'milestone', priority: 74 },
    { key: 'deal', type: 'dealOfDay', priority: 70 },
    { key: 'trending', type: 'trendingNearYou', priority: 64 },
    { key: 'beverages', type: 'productRail', priority: 60, props: { title: 'Chai & coffee essentials', subtitle: 'Mandi rates for tea stalls', categoryId: 'tea' } },
    { key: 'frequent', type: 'frequentlyBought', priority: 55 },
    { key: 'lucky', type: 'luckyDraw', priority: 50 },
    { key: 'snacks', type: 'productRail', priority: 45, props: { title: 'Counter snacks that sell fast', subtitle: 'Small packs, quick rotation', categoryId: 'snacks' } },
    { key: 'cats', type: 'shopByCategory', priority: 40 },
    { key: 'collections', type: 'collections', priority: 30 },
    { key: 'footer', type: 'footer', priority: 0 },
  ],
};
