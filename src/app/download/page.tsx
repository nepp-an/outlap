import type { Metadata } from "next";
import { HomeDownloads } from "@/components/home/HomeDownloads";
import { LEAD, SiteIntro, SitePage } from "@/components/home/SitePage";
import { SITE_NAME } from "@/lib/site";

const DESCRIPTION =
  "Play Outlap in your browser. This unofficial fork does not ship desktop or Android packages.";

const SHARE_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Outlap: unofficial fork of LibreCorsa, free open-source racing sim in your browser",
};

export const metadata: Metadata = {
  title: "Download",
  description: DESCRIPTION,
  alternates: { canonical: "/download" },
  openGraph: {
    type: "website",
    url: "/download",
    siteName: SITE_NAME,
    title: `Download | ${SITE_NAME}`,
    description: DESCRIPTION,
    locale: "en_US",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `Download | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

export default function DownloadPage() {
  return (
    <SitePage>
      <SiteIntro title="Play Outlap">
        <p className={LEAD}>
          This fork is a web build only: play in your browser. Official LibreCorsa desktop and Android apps are not
          redistributed here. The page below is kept for reference; prefer the Play now button.
        </p>
      </SiteIntro>

      <HomeDownloads variant="page" />
    </SitePage>
  );
}
