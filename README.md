# Fairdeal — B2B wholesale app (UI prototype)

Expo SDK 58 · React Native 0.88 · Expo Router · Reanimated 4 · expo-haptics.
UI/UX prototype: all data is static, there is no backend.

## Run

```bash
npm install
npx expo run:ios     # first time: builds the native app into the simulator
npx expo start       # afterwards: just start Metro and reopen the app
```

If CocoaPods fails with an encoding error, run with `LANG=en_US.UTF-8`.

## Personalized home

Tap the avatar (or the store/location line) on Home to switch user and location.

| User | Home starts with |
|---|---|
| Sharma General Store (new) | Welcome banner → ₹300 coupon → How it works → Categories → Starter kits |
| Gupta Kirana (repeat, weekly) | Resume unfinished cart → Saturday smart cart → Banners → Order again → Pay later |
| Verma Chai Corner (repeat, daily) | Daily chai smart cart → Order again → Banners → Resume cart → Pay later |

Locations add their own section (Delhi cold wave, Gurugram poor AQI, Noida wedding season)
and change the “Trending near you” products. The top tabs (Winter, Shaadi, Snacks…) recolour
the header and swap in a focused feed.

## Folder structure

```
src/
  app/                  routes only (thin files that re-export feature screens)
  features/
    home/               HomeScreen, header, skeleton, sections/ (+ registry.tsx)
    categories/ reorder/ orders/ product/ cart/ search/ persona/
  components/
    ui/                 AppText, PressableScale, AddButton, Skeleton, Icon, SectionHeader
    product/            ProductCard, ProductRail
    navigation/         FloatingTabBar, CartBar, ScreenHeader
    splash/             AnimatedSplash
  data/                 static catalogue, personas, locations, home layouts, images
  personalization/      buildHomeFeed: layout + location + cart → ordered sections
  store/                tiny stores for cart and session (user/location)
  hooks/                haptics, fake loading, countdown
  theme/                colours, type scale, spacing, radius, shadows, motion
  types/
assets/products/        bundled product packshots (Open Food Facts)
```

To add a home section: write the component in `features/home/sections/`, add one `case` in
`registry.tsx`, and list it in the user layouts in `data/homeLayouts.ts`.
