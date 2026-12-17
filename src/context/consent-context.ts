import { createContext } from "react";

import type { ConsentPreferences, ConsentState } from "@/types/consent";

export type ConsentContextValue = {
  consent: ConsentState | null;
  preferences: ConsentPreferences;
  hasConsentChoice: boolean;
  isHydrated: boolean;
  isPreferencesOpen: boolean;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (preferences: ConsentPreferences) => void;
  openPreferences: () => void;
  closePreferences: () => void;
};

export const ConsentContext = createContext<ConsentContextValue | null>(null);
