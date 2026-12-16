"use client";

import { useEffect } from "react";

/** Last-resort error screen, used when even the site's header and footer cannot load. */
export default function RootError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#240808] px-4 text-center">
      <div className="max-w-md space-y-4">
        <h1 className="font-royal text-2xl sm:text-3xl font-bold text-[#F5E6B3]">JMD Events &amp; Caters</h1>
        <p className="text-sm text-white/80">The website is having a short problem. Please try again in a minute.</p>
        <button
          onClick={() => retry()}
          className="px-5 py-2.5 rounded-xl bg-[#C9A84C] text-[#240808] text-sm font-bold"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
