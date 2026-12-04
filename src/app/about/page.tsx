import type { Metadata } from "next";
import Link from "next/link";
import { GAME_FACTS } from "@/components/home/home-data";
import { LEAD, READ, SiteIntro, SitePage, SiteSection, TEXT_LINK } from "@/components/home/SitePage";
import enHome from "@/i18n/messages/en/home.json";
import { CONTACT_URL, DOCS_URL, REPO_URL, SITE_NAME, UPSTREAM_REPO_URL, UPSTREAM_URL } from "@/lib/site";

const DESCRIPTION = "What Outlap is: an unofficial, non-commercial fork of LibreCorsa, what is in this build, and where to find the source.";

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { type: "website", url: "/about", siteName: SITE_NAME, title: `About | ${SITE_NAME}`, description: DESCRIPTION, locale: "en_US" },
  twitter: { card: "summary", title: `About | ${SITE_NAME}`, description: DESCRIPTION },
};

export default function AboutPage() {
  return (
    <SitePage>
      <SiteIntro title={`About ${SITE_NAME}`}>
        <p className={LEAD}>
          {SITE_NAME} is a free, open-source racing simulator that runs in your browser. It is an unofficial,
          non-commercial fork of{" "}
          <a href={UPSTREAM_URL} className={TEXT_LINK}>
            LibreCorsa
          </a>{" "}
          by Alp Yalay. This copy is not the official LibreCorsa site, and it is not affiliated with Formula 1, the FIA,
          any team, or any circuit official.
        </p>
      </SiteIntro>

      <SiteSection id="game" title="What is in this build">
        <p className={READ}>
          This fork ships only what the public repository already carries: the LC25 and LC26 prototypes, and RISE
          Motordrome (full and short layouts). It does not mirror the other cars and circuits hosted on librecorsa.org.
          Drive hot laps, time trials and races against AI; lap times stay in your browser. Friend rooms can still use
          the game&apos;s public PeerJS broker (that broker can see participant IP addresses). There is no Outlap
          account, online board, or scheduled race server on this host.
        </p>
        <p className={READ}>
          Every{" "}
          <Link href="/cars" className={TEXT_LINK}>
            car
          </Link>{" "}
          and{" "}
          <Link href="/circuits" className={TEXT_LINK}>
            circuit
          </Link>{" "}
          has its own list, with who made it.
        </p>
        <dl className="m-0 flex max-w-[68ch] flex-col">
          {GAME_FACTS.map((fact) => {
            const { label, text } = enHome.hub.facts[fact];
            return (
              <div key={fact} className="grid grid-cols-[110px_minmax(0,1fr)] gap-x-5 border-t border-lc-line py-3.5 max-sm:grid-cols-1 max-sm:gap-y-1">
                <dt className="lc-lbl pt-0.5">{label}</dt>
                <dd className="lc-body m-0 text-[16px] text-lc-chalk">{text}</dd>
              </div>
            );
          })}
        </dl>
      </SiteSection>


      <SiteSection id="faq" title="Frequently asked questions">
        <dl className="m-0 flex max-w-[68ch] flex-col">
          <div className="border-t border-lc-line py-3.5">
            <dt className="lc-h3 m-0 text-[18px] text-lc-chalk">What is Outlap?</dt>
            <dd className={`${READ} mt-2`}>
              Outlap is a free, open-source browser racing game. It is an unofficial, non-commercial fork of{" "}
              <a href={UPSTREAM_URL} className={TEXT_LINK}>
                LibreCorsa
              </a>{" "}
              by Alp Yalay. You can{" "}
              <Link href="/play" className={TEXT_LINK}>
                play Outlap in your browser
              </Link>{" "}
              with no install.
            </dd>
          </div>
          <div className="border-t border-lc-line py-3.5">
            <dt className="lc-h3 m-0 text-[18px] text-lc-chalk">Is it free?</dt>
            <dd className={`${READ} mt-2`}>
              Yes. Outlap is free, with no account, no ads and no paid unlocks. Corresponding source is on{" "}
              <a href={REPO_URL} className={TEXT_LINK}>
                GitHub
              </a>
              .
            </dd>
          </div>
          <div className="border-t border-lc-line py-3.5">
            <dt className="lc-h3 m-0 text-[18px] text-lc-chalk">Do I need to install anything?</dt>
            <dd className={`${READ} mt-2`}>
              No. Open{" "}
              <Link href="/play" className={TEXT_LINK}>
                the Play page
              </Link>{" "}
              in a modern browser on a computer, phone or tablet.
            </dd>
          </div>
          <div className="border-t border-lc-line py-3.5">
            <dt className="lc-h3 m-0 text-[18px] text-lc-chalk">What cars and tracks are included?</dt>
            <dd className={`${READ} mt-2`}>
              This build includes the{" "}
              <Link href="/cars" className={TEXT_LINK}>
                LC25 and LC26 prototypes
              </Link>{" "}
              and{" "}
              <Link href="/circuits" className={TEXT_LINK}>
                RISE Motordrome
              </Link>{" "}
              (full and short layouts). It does not mirror the wider catalogue on the official LibreCorsa site.
            </dd>
          </div>
          <div className="border-t border-lc-line py-3.5">
            <dt className="lc-h3 m-0 text-[18px] text-lc-chalk">Is this the official LibreCorsa site?</dt>
            <dd className={`${READ} mt-2`}>
              No. This is an unofficial fork. The official project is at{" "}
              <a href={UPSTREAM_URL} className={TEXT_LINK}>
                librecorsa.org
              </a>
              . More about this copy is on the{" "}
              <Link href="/about" className={TEXT_LINK}>
                About Outlap
              </Link>{" "}
              page.
            </dd>
          </div>
        </dl>
      </SiteSection>

      <SiteSection id="source" title="Source and licence">
        <p className={READ}>
          Corresponding source for this modified version is published under GNU Affero GPL v3 or later at{" "}
          <a href={REPO_URL} className={TEXT_LINK}>
            {REPO_URL.replace("https://", "")}
          </a>
          . The upstream project is{" "}
          <a href={UPSTREAM_REPO_URL} className={TEXT_LINK}>
            github.com/librecorsa/librecorsa
          </a>
          . The{" "}
          <a href={DOCS_URL} className={TEXT_LINK}>
            official docs
          </a>{" "}
          still describe how the simulator works. Questions about this fork:{" "}
          <a href={CONTACT_URL} className={TEXT_LINK}>
            open an issue
          </a>
          .
        </p>
        <p className={READ}>
          RISE Motordrome is by Alp Yalay (LibreCorsa),{" "}
          <a href={UPSTREAM_URL} className={TEXT_LINK}>
            https://librecorsa.org
          </a>
          , licensed under{" "}
          <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" className={TEXT_LINK}>
            CC BY-NC-SA 4.0
          </a>
          . This site is non-commercial: no ads, no paid unlocks, no paywall.
        </p>
        <p className={READ}>
          <Link href="/privacy" className={TEXT_LINK}>
            Privacy policy
          </Link>
          {" · "}
          <Link href="/press" className={TEXT_LINK}>
            Press &amp; media
          </Link>
        </p>
      </SiteSection>
    </SitePage>
  );
}
