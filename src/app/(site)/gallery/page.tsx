import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import GalleryGrid from "@/components/GalleryGrid";
import { getGallery } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Photos",
  description: "Food, counters and setups from our weddings and functions.",
};

export default async function GalleryPage() {
  const gallery = await getGallery();
  return (
    <>
      <PageHeader title="Photos" intro="Food, live counters and setups from weddings and functions we have catered." />
      <GalleryGrid items={gallery} />
    </>
  );
}
