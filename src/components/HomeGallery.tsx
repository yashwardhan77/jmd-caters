import Link from "next/link";
import Image from "next/image";
import type { GalleryItem } from "@/types";

/** Five photos: one large and four small on desktop, a simple 2-column grid on phones. */
export default function HomeGallery({ items }: { items: GalleryItem[] }) {
  const photos = items.slice(0, 5);
  if (photos.length === 0) return null;

  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-3">
          <h2 className="font-royal text-3xl font-bold text-[#3F0B0B]">From our events</h2>
          <Link href="/gallery" className="text-sm font-semibold text-[#6B1A1A] hover:underline">
            All photos →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3 lg:h-[480px]">
          {photos.map((item, i) => (
            <Link
              key={item.id}
              href="/gallery"
              className={`group relative overflow-hidden rounded-lg bg-stone-200 aspect-[4/3] lg:aspect-auto ${
                i === 0 ? "col-span-2 lg:row-span-2" : ""
              }`}
            >
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                sizes={i === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                className="object-cover"
              />
              <span className="absolute left-2 bottom-2 rounded bg-black/60 px-2 py-1 text-xs text-white">
                {item.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
