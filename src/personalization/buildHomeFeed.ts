import { tabCategoryMap, topTabs } from '@/data/catalog';
import { homeLayouts } from '@/data/homeLayouts';
import type { CartLine, Location, Persona, SectionConfig } from '@/types';

type FeedInput = {
  persona: Persona;
  location: Location;
  /** Lines in the live cart; a draft cart is hidden once the user resumes it. */
  cart: CartLine[];
  tabId: string;
};

/**
 * Turns a static layout into the ordered list of sections for this user.
 * Rules (all client-side, no backend):
 * 1. Start from the user segment's layout.
 * 2. Add a location-only section when the area has a live signal (cold wave, AQI, wedding season).
 * 3. Push an unfinished cart to the very top if it was saved recently.
 * 4. Drop sections whose data the user does not have.
 * 5. Category tabs swap the feed for a focused one.
 */
export function buildHomeFeed({ persona, location, cart, tabId }: FeedInput): SectionConfig[] {
  if (tabId !== 'all') return buildTabFeed(tabId);

  const sections: SectionConfig[] = [...homeLayouts[persona.id]];

  if (location.signal !== 'none') {
    sections.push({ key: `signal-${location.id}`, type: 'localSignal', priority: 88, props: { signal: location.signal } });
  }

  const hasLiveCart = cart.length > 0;

  return sections
    .filter((s) => {
      if (s.type === 'resumeCart') return !!persona.draftCart && !hasLiveCart;
      if (s.type === 'smartCart') return !!persona.smartCart;
      if (s.type === 'buyAgain') return persona.pastOrders.length > 0;
      if (s.type === 'creditLine') return !!persona.credit;
      if (s.type === 'becauseYouBought') return !!persona.becauseYouBought;
      if (s.type === 'frequentlyBought') return !!persona.frequentIds?.length;
      return true;
    })
    .map((s) => {
      // A draft saved within hours is the hottest intent on the page.
      if (s.type === 'resumeCart' && persona.draftCart?.savedAgo.includes('hour')) {
        return { ...s, priority: 110 };
      }
      return s;
    })
    .sort((a, b) => b.priority - a.priority);
}

function buildTabFeed(tabId: string): SectionConfig[] {
  const tab = topTabs.find((t) => t.id === tabId);
  const categoryIds = tabCategoryMap[tabId] ?? [];
  const tabBanner: Record<string, string> = { winter: 'winter', wedding: 'shaadi', snacks: 'megaSale', beverages: 'margin', care: 'winter', home: 'megaSale' };

  return [
    { key: `${tabId}-hero`, type: 'heroCarousel', priority: 100, props: { bannerIds: [tabBanner[tabId] ?? 'megaSale'] } },
    ...categoryIds.map((categoryId, i) => ({
      key: `${tabId}-${categoryId}`,
      type: 'productRail' as const,
      priority: 90 - i,
      props: { title: i === 0 ? `Top picks in ${tab?.label}` : 'More to stock up', categoryId },
    })),
    { key: `${tabId}-deal`, type: 'dealOfDay', priority: 60 },
    { key: `${tabId}-collections`, type: 'collections', priority: 50 },
    { key: `${tabId}-footer`, type: 'footer', priority: 0 },
  ];
}
