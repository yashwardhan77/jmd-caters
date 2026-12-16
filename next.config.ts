import type { NextConfig } from "next";

// Images uploaded by admins live in the Supabase "jmd-media" bucket.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: supabaseUrl
      ? [new URL(`${supabaseUrl}/storage/v1/object/public/jmd-media/**`)]
      : [],
  },
};

export default nextConfig;
