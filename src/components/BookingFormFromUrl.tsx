"use client";

import { useSearchParams } from "next/navigation";
import BookingForm from "@/components/BookingForm";
import type { CateringPackage } from "@/types";

/** Booking form that preselects the menu from ?menu=... (use inside <Suspense>). */
export default function BookingFormFromUrl({ packages }: { packages: CateringPackage[] }) {
  const menu = useSearchParams().get("menu") ?? "";
  return <BookingForm key={menu} packages={packages} initialMenu={menu} />;
}
