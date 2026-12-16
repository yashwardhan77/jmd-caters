import type { Faq } from "@/types";

/** Questions and answers, using native <details> (works without JavaScript). */
export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-black/10 border-y border-black/10">
      {faqs.map((faq, i) => (
        <details key={faq.id} className="group py-4" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#1E1A1A] [&::-webkit-details-marker]:hidden">
            {faq.question}
            <span className="text-xl leading-none text-[#6B1A1A] group-open:rotate-45 transition-transform" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="mt-2 text-[#5C4D45] leading-relaxed">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
