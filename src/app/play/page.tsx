import type { Metadata } from "next";
import { TrackGate } from "@/components/TrackGate";
import { AccountDialogs } from "@/components/account/AccountDialogs";
import { OfficialSiteGate } from "@/components/OfficialSiteGate";
import { SITE_NAME } from "@/lib/site";

const PLAY_TITLE = "Play Outlap: Free Browser Racing Game";
const PLAY_DESCRIPTION =
  "Play Outlap now in your browser: a free, open-source racing game. No install, no account, no ads. Drive the LC25 and LC26 prototypes at RISE Motordrome.";

export const metadata: Metadata = {
  title: { absolute: PLAY_TITLE },
  description: PLAY_DESCRIPTION,
  alternates: { canonical: "/play" },
  openGraph: { type: "website", url: "/play", siteName: SITE_NAME, title: PLAY_TITLE, description: PLAY_DESCRIPTION, locale: "en_US" },
};

/** The game itself. The home page (src/app/page.tsx) links here; nothing of the simulator loads before that. */
export default function PlayPage() {
  return (
    <main className="h-dvh w-screen overflow-hidden bg-lc-void">
      {/* Read by screen readers and search engines; the game itself draws to a canvas */}
      <h1 className="sr-only">{PLAY_TITLE}</h1>
      <p className="sr-only">{PLAY_DESCRIPTION}</p>
      {/* In another site's frame, a card that opens this same Outlap page in a new tab instead of the game */}
      <OfficialSiteGate>
        <TrackGate />
        {/* Once for the whole page, across circuit reloads: starts the account side and asks its questions */}
        <AccountDialogs />
      </OfficialSiteGate>
    </main>
  );
}
