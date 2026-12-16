"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";

/** Shown when a page's content cannot be loaded. The header and footer (with phone numbers) stay visible. */
export default function SiteError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="py-24 px-4 text-center">
      <div className="max-w-md mx-auto space-y-4">
        <h1 className="font-royal text-2xl sm:text-3xl font-bold text-[#3F0B0B]">This page could not load</h1>
        <p className="text-sm text-[#4A3B32]">
          Please try again in a moment. You can also call or WhatsApp us using the numbers above and below.
        </p>
        <button
          onClick={() => retry()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6B1A1A] text-[#F5E6B3] text-sm font-bold"
        >
          <RefreshCw className="w-4 h-4" />
          Try again
        </button>
      </div>
    </section>
  );
}
