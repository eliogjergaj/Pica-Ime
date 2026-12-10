'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { RestaurantSettings } from '@/config/restaurant';

const SettingsContext = createContext<RestaurantSettings | null>(null);

/** Restaurant settings (from the admin panel / database) for client components. */
export function SettingsProvider({ settings, children }: { settings: RestaurantSettings; children: ReactNode }) {
  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>;
}

export function useSettings(): RestaurantSettings {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside <SettingsProvider>');
  return ctx;
}
