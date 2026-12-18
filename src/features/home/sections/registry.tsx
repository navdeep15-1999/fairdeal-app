import type { Location, Persona, SectionConfig } from '@/types';

import { BuyAgain, ResumeCart, SmartCart } from './CartSections';
import { BrandSpotlight, Collections, Footer, FrequentlyBought, ShopByCategory } from './DiscoverySections';
import { HeroCarousel } from './HeroCarousel';
import { BecauseYouBought, DealOfDay, PriceDrop, ProductRailSection, TrendingNearYou } from './ProductSections';
import { CreditLine, HowItWorks, LocalSignal, LuckyDraw, Milestone, StarterKits, WelcomeOffer } from './PromoSections';

type Ctx = { persona: Persona; location: Location };

/** Maps a section config to its component. Adding a section = one line here + one layout entry. */
export function renderSection(section: SectionConfig, { persona, location }: Ctx) {
  const p = section.props ?? {};
  switch (section.type) {
    case 'heroCarousel':
      return <HeroCarousel bannerIds={p.bannerIds as string[]} />;
    case 'resumeCart':
      return <ResumeCart persona={persona} />;
    case 'smartCart':
      return <SmartCart persona={persona} />;
    case 'buyAgain':
      return <BuyAgain persona={persona} />;
    case 'creditLine':
      return <CreditLine persona={persona} />;
    case 'welcomeOffer':
      return <WelcomeOffer />;
    case 'howItWorks':
      return <HowItWorks />;
    case 'starterKits':
      return <StarterKits />;
    case 'milestone':
      return <Milestone persona={persona} />;
    case 'shopByCategory':
      return <ShopByCategory />;
    case 'dealOfDay':
      return <DealOfDay />;
    case 'trendingNearYou':
      return <TrendingNearYou location={location} />;
    case 'localSignal':
      return <LocalSignal signal={p.signal as 'coldWave'} location={location} />;
    case 'productRail':
      return <ProductRailSection {...(p as { title: string })} />;
    case 'becauseYouBought':
      return <BecauseYouBought persona={persona} />;
    case 'brandSpotlight':
      return <BrandSpotlight />;
    case 'collections':
      return <Collections />;
    case 'priceDrop':
      return <PriceDrop />;
    case 'luckyDraw':
      return <LuckyDraw />;
    case 'frequentlyBought':
      return <FrequentlyBought persona={persona} />;
    case 'footer':
      return <Footer />;
    default:
      return null;
  }
}

/** Full-bleed sections carry their own background and need no extra gap. */
export const FULL_BLEED = new Set(['dealOfDay', 'trendingNearYou']);
