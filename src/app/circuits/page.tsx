import type { Metadata } from "next";
import Link from "next/link";
import { CatalogueCredit } from "@/components/home/CatalogueCredit";
import { LEAD, READ, SiteIntro, SitePage, SiteSection, TEXT_LINK } from "@/components/home/SitePage";
import { withBasePath } from "@/lib/base-path";
import { homeQualityText } from "@/lib/home/quality";
import { trackModelSource } from "@/lib/model-source";
import { SITE_NAME } from "@/lib/site";
import { CIRCUIT_TYPE_LABELS, CIRCUIT_VENUES, circuitType, type CircuitVenue } from "@/lib/track-registry";

// Every listed circuit and layout as a page that reads without any script, for search engines and anyone without the
// game running: the home page's Circuits section says the same only once the page runs. Built from the same list as
// the game's menus (unlisted circuits are left out), so it changes with every circuit added.

const isHillClimb = (v: CircuitVenue) => v.layouts.every((t) => circuitType(t) === "hillclimb");
const CIRCUITS = CIRCUIT_VENUES.filter((v) => !isHillClimb(v));
const HILL_CLIMBS = CIRCUIT_VENUES.filter(isHillClimb);
const DESCRIPTION = "RISE Motordrome in Outlap, a free browser racing game: the full Grand Prix layout and the short layout, by Alp Yalay (LibreCorsa). Drive both in your browser.";

export const metadata: Metadata = {
  title: { absolute: `RISE Motordrome (Full and Short) | ${SITE_NAME}` },
  description: DESCRIPTION,
  alternates: { canonical: "/circuits" },
  openGraph: { type: "website", url: "/circuits", siteName: SITE_NAME, title: `RISE Motordrome (Full and Short) | ${SITE_NAME}`, description: DESCRIPTION, locale: "en_US" },
  twitter: { card: "summary_large_image", title: `RISE Motordrome (Full and Short) | ${SITE_NAME}`, description: DESCRIPTION },
};

const km = (m: number) => `${(m / 1000).toFixed(2)} km`;
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const TH = "lc-lbl py-2 pe-4 text-start font-semibold";
const TD = "py-2.5 pe-4 align-top";

function Venue({ v }: { v: CircuitVenue }) {
  const grade = homeQualityText().circuits[v.layouts[0].quality];
  const kinds = [...new Set(v.layouts.map((t) => CIRCUIT_TYPE_LABELS[circuitType(t)]))];
  const source = trackModelSource(v.layouts[0]);
  return (
    <li id={v.id} className="flex scroll-mt-6 flex-col gap-3 border-t border-lc-line py-6 last:border-b">
      <h3 className="lc-h3 m-0 text-lc-chalk">{v.name}</h3>
      <p className="lc-hint m-0 text-[14px]">
        {v.city}, {v.country} · {kinds.join(", ")}
      </p>
      <p className="lc-body m-0 max-w-[68ch] text-[15px] leading-[1.55]">
        <span className="font-semibold text-lc-chalk">{grade.filterLabel}.</span> {grade.description}
      </p>
      {/* relative: the hidden header labels sit inside this scroll box, not against the page, which they would widen */}
      <div className="relative max-w-full overflow-x-auto">
        <table className="lc-body w-full border-collapse text-[15px] sm:min-w-[440px]">
          <caption className="sr-only">Layouts of {v.name}</caption>
          <thead>
            <tr className="border-b border-lc-line">
              <th scope="col" className={TH}>
                Layout
              </th>
              <th scope="col" className={TH}>
                Length
              </th>
              <th scope="col" className={TH}>
                Turns
              </th>
              {/* Phones leave it out, so the Drive links fit without scrolling sideways */}
              <th scope="col" className={`${TH} max-sm:hidden`}>
                Direction
              </th>
              <th scope="col" className={TH}>
                <span className="sr-only">Drive it</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {v.layouts.map((t) => (
              <tr key={t.id} className="border-b border-lc-line last:border-b-0">
                <th scope="row" className={`${TD} text-start font-medium text-lc-chalk`}>
                  {t.layout}
                </th>
                <td className={`${TD} lc-mono tabular-nums`}>{km(t.lengthM)}</td>
                <td className={`${TD} lc-mono tabular-nums`}>{t.turns}</td>
                <td className={`${TD} max-sm:hidden`}>{capital(t.direction)}</td>
                <td className={TD}>
                  <a href={withBasePath(`/play?track=${encodeURIComponent(t.id)}`)} className={TEXT_LINK} aria-label={`Drive ${v.name}, ${t.layout}`}>
                    Drive
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {source ? <CatalogueCredit label="Circuit" source={source} /> : null}
    </li>
  );
}

export default function CircuitsPage() {
  return (
    <SitePage>
      <SiteIntro title="RISE Motordrome (full and short)">
        <p className={LEAD}>
          This fork includes RISE Motordrome by Alp Yalay (LibreCorsa): the full Grand Prix layout and the short layout,
          both free to drive in your browser. Each layout lists its length, turns and who made it.
        </p>
      </SiteIntro>

      <SiteSection id="circuits" title="Circuits">
        <ul className="m-0 flex list-none flex-col p-0">
          {CIRCUITS.map((v) => (
            <Venue key={v.id} v={v} />
          ))}
        </ul>
      </SiteSection>

      {HILL_CLIMBS.length ? (
        <SiteSection id="hill-climbs" title="Hill climbs">
          <p className={READ}>A road from a start line to a finish line somewhere else, driven as one timed run.</p>
          <ul className="m-0 flex list-none flex-col p-0">
            {HILL_CLIMBS.map((v) => (
              <Venue key={v.id} v={v} />
            ))}
          </ul>
        </SiteSection>
      ) : null}

      <SiteSection id="more" title="More">
        <p className={READ}>
          <Link href="/play" className={TEXT_LINK}>
            Play this browser racing game
          </Link>
          {" · "}
          <Link href="/cars" className={TEXT_LINK}>
            LC25 and LC26 prototypes
          </Link>
          {" · "}
          <Link href="/about#faq" className={TEXT_LINK}>
            About {SITE_NAME}
          </Link>
        </p>
      </SiteSection>
    </SitePage>
  );
}
