import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PackagesCatalog from "@/components/PackagesCatalog";
import LiveCountersShowcase from "@/components/LiveCountersShowcase";
import CostEstimator from "@/components/CostEstimator";
import { getLiveCounters, getPackages, getSiteSettings } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Menus & prices",
  description: "Per-plate catering menus and live counters, with a budget calculator.",
};

export default async function PackagesPage() {
  const [settings, packages, counters] = await Promise.all([getSiteSettings(), getPackages(), getLiveCounters()]);

  return (
    <>
      <PageHeader
        title="Menus and prices"
        intro="Prices are per plate for the menu shown. Tell us what you would like to change and we will give you a price for your own menu."
      />
      <PackagesCatalog packages={packages} whatsapp={settings.primaryWhatsapp} />
      <LiveCountersShowcase counters={counters} />
      <CostEstimator packages={packages} counters={counters} />
    </>
  );
}
