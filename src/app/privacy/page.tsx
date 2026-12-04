import type { Metadata } from "next";
import { LEAD, READ, SiteIntro, SitePage, SiteSection, TEXT_LINK } from "@/components/home/SitePage";
import { CONTACT_URL, REPO_URL, SITE_NAME, UPSTREAM_URL } from "@/lib/site";

// What this hosted fork actually keeps and sends. It does not run the upstream online stack
// (accounts, boards, usage totals, first-party rooms). Change this page if that changes.
const DESCRIPTION =
  "What Outlap keeps in your browser, what this unofficial fork may send, and how to have it removed.";
const UPDATED = "4 December 2026";

export const metadata: Metadata = {
  title: "Privacy",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: { type: "website", url: "/privacy", siteName: SITE_NAME, title: `Privacy | ${SITE_NAME}`, description: DESCRIPTION, locale: "en_US" },
  twitter: { card: "summary", title: `Privacy | ${SITE_NAME}`, description: DESCRIPTION },
};

const LIST = "lc-body m-0 flex max-w-[68ch] list-disc flex-col gap-3 ps-5 text-[16px] leading-[1.6] marker:text-lc-dim";
const B = "font-semibold text-lc-chalk";

export default function PrivacyPage() {
  return (
    <SitePage>
      <SiteIntro title="Privacy">
        <p className={LEAD}>
          Outlap has no ads. This unofficial fork does not run player accounts, online lap boards, or a first-party room
          server. You can play without an account and without giving a name. The official LibreCorsa service at{" "}
          <a href={UPSTREAM_URL} className={TEXT_LINK}>
            librecorsa.org
          </a>{" "}
          has its own privacy policy.
        </p>
        <p className="lc-hint m-0">Last changed {UPDATED}</p>
      </SiteIntro>

      <SiteSection id="browser" title="What stays in your browser">
        <p className={READ}>
          Your settings, controls, car setups, saved laps, race history, careers and any driver name you type are kept
          in your browser’s own storage on your device. None of that is uploaded to an Outlap server, because this host
          does not run one. Clearing this site’s data in your browser removes it. If you switch on a local telemetry
          bridge, that data goes only to a program you run on your own computer or on your own network.
        </p>
      </SiteSection>

      <SiteSection id="online" title="What may go online">
        <ul className={LIST}>
          <li>
            <span className={B}>Static hosting.</span> Cloudflare is used only to serve this static site (pages, scripts
            and game assets). It is not used here as an account, leaderboard, usage, or room-relay backend.
          </li>
          <li>
            <span className={B}>Site analytics.</span> We use{" "}
            <a href="https://www.pvuv.ai/" className={TEXT_LINK}>
              pvuv.ai
            </a>{" "}
            to understand how the site is used (for example, which pages are visited). It may collect technical data such
            as pages viewed and a truncated hash of the IP address. We do not sell your personal data.
          </li>
          <li>
            <span className={B}>Friend rooms (optional).</span> If you open a friend room, the game may use a public
            PeerJS broker to introduce players to each other. That broker can see participant IP addresses. After that,
            the session is peer-to-peer. This fork does not run its own room server or TURN relay.
          </li>
          <li>
            <span className={B}>What this host does not run.</span> There are no Outlap accounts, no online lap boards,
            no scheduled races, and this host does not collect its own usage or live-player totals.
          </li>
        </ul>
      </SiteSection>

      <SiteSection id="choices" title="Your choices">
        <p className={READ}>
          You can play without a name, and you can clear the browser’s storage for this site at any time. This host has
          no account to delete. If you have a privacy question about this fork, or want something on this site
          corrected or taken down, open an issue at{" "}
          <a href={CONTACT_URL} className={TEXT_LINK}>
            {CONTACT_URL.replace("https://", "")}
          </a>
          .
        </p>
        <p className={READ}>
          Outlap is an unofficial, non-commercial fork of LibreCorsa. Corresponding source for this modified version is
          published under GNU Affero GPL v3 or later at{" "}
          <a href={REPO_URL} className={TEXT_LINK}>
            {REPO_URL.replace("https://", "")}
          </a>
          . This page changes whenever what the site keeps changes.
        </p>
      </SiteSection>
    </SitePage>
  );
}
