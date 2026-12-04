import type { Metadata } from "next";
import { NOINDEX_ROBOTS, SITE_NAME } from "@/lib/site";
import { AdminStats } from "./AdminStats";

// The owner's numbers. Not linked from anywhere, not in the sitemap and not indexed; the title and the page say nothing
// until the key opens it. The page holds no data: it asks the online side with the key (cloudflare/api/admin.ts),
// which answers no one else
export const metadata: Metadata = {
  title: { absolute: SITE_NAME },
  robots: NOINDEX_ROBOTS,
};

export default function AdminPage() {
  return <AdminStats />;
}
