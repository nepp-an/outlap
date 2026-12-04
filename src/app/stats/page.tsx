import type { Metadata } from "next";
import { NOINDEX_ROBOTS, SITE_NAME } from "@/lib/site";
import { PublicStats } from "./PublicStats";

const DESCRIPTION =
  "Outlap does not run public online stats or lap boards. Official LibreCorsa service stats, if you need them, are on the official site.";

const SHARE_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "An Outlap open-wheeler on the start-finish straight of RISE Motordrome",
};

export const metadata: Metadata = {
  title: "Stats",
  description: DESCRIPTION,
  robots: NOINDEX_ROBOTS,
  openGraph: {
    type: "website",
    url: "/stats",
    siteName: SITE_NAME,
    title: `Stats | ${SITE_NAME}`,
    description: DESCRIPTION,
    locale: "en_US",
    images: [SHARE_IMAGE],
  },
  twitter: { card: "summary_large_image", title: `Stats | ${SITE_NAME}`, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

export default function StatsPage() {
  return <PublicStats />;
}
