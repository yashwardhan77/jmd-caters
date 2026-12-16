import type { Metadata } from "next";

// Keep the admin console out of search engines.
export const metadata: Metadata = {
  title: "Admin | JMD Events & Caters",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
