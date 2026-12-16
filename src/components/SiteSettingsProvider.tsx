"use client";

import { createContext, useContext } from "react";
import type { SiteSettings } from "@/types";

const SiteSettingsContext = createContext<SiteSettings | null>(null);

/** Makes the business settings (loaded on the server) available to client components. */
export default function SiteSettingsProvider({
  settings,
  children,
}: {
  settings: SiteSettings;
  children: React.ReactNode;
}) {
  return <SiteSettingsContext.Provider value={settings}>{children}</SiteSettingsContext.Provider>;
}

export function useSiteSettings(): SiteSettings {
  const settings = useContext(SiteSettingsContext);
  if (!settings) throw new Error("useSiteSettings must be used inside <SiteSettingsProvider>");
  return settings;
}
