import { getLocation } from '@/data/locations';
import { getPersona } from '@/data/personas';
import type { UserSegment } from '@/types';

import { cartStore } from './cart';
import { createStore } from './createStore';

type SessionState = {
  personaId: UserSegment;
  locationId: string;
  /** Bumps on every persona/location switch so the home can replay its loading state. */
  version: number;
};

export const sessionStore = createStore<SessionState>({
  personaId: 'repeatKirana',
  locationId: getPersona('repeatKirana').defaultLocationId,
  version: 0,
});

export const useSession = () => {
  const personaId = sessionStore.useStore((s) => s.personaId);
  const locationId = sessionStore.useStore((s) => s.locationId);
  const version = sessionStore.useStore((s) => s.version);
  return { persona: getPersona(personaId), location: getLocation(locationId), version };
};

export const switchPersona = (personaId: UserSegment) => {
  sessionStore.setState((s) => ({ personaId, locationId: getPersona(personaId).defaultLocationId, version: s.version + 1 }));
  cartStore.setState({ lines: [] });
};

export const switchLocation = (locationId: string) =>
  sessionStore.setState((s) => ({ locationId, version: s.version + 1 }));
