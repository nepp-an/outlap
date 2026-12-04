/** Public address of this hosted fork, for canonical URLs, the sitemap and share cards */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://outlap-1nd.pages.dev").replace(/\/+$/, "");

export const SITE_NAME = "Outlap";
export const SITE_TITLE = "Outlap: Free Browser Racing Game (Open-Source Sim)";
export const SITE_DESCRIPTION =
  "Play Outlap in your browser: a free, open-source racing game with 500 Hz physics. This unofficial, non-commercial fork of LibreCorsa ships the LC25 and LC26 prototypes and RISE Motordrome. No account, no install, no ads.";

/** Pages this host does not offer as public services (accounts, stats, admin, UI kit) */
export const NOINDEX_ROBOTS = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: { index: false, follow: false, nocache: true },
} as const;
export const REPO_URL = "https://github.com/nepp-an/outlap";
/** Upstream project this fork is based on */
export const UPSTREAM_NAME = "LibreCorsa";
export const UPSTREAM_URL = "https://librecorsa.org";
export const UPSTREAM_REPO_URL = "https://github.com/librecorsa/librecorsa";
export const UPSTREAM_DOCS_URL = "https://docs.librecorsa.org";
/** Where a rights holder asks for an asset to be credited, corrected or removed */
export const TAKEDOWN_URL = `${REPO_URL}/issues/new`;
/** Tips go to the original LibreCorsa author; this fork is non-commercial and unlocks nothing */
export const SUPPORT_URL = "https://buymeacoffee.com/alpyalayg";
export const SUPPORT_MONTHLY_URL = "https://buymeacoffee.com/alpyalayg/membership";
/** Contact for this fork: GitHub issues. Do not use the upstream author's inbox as if it were ours. */
export const CONTACT_EMAIL = "";
export const CONTACT_URL = `${REPO_URL}/issues`;
/** Upstream docs (porting guides and how the physics work). This fork does not host its own docs site. */
export const DOCS_URL = UPSTREAM_DOCS_URL;
export const DOCS_FAQ_URL = `${DOCS_URL}/faq/`;
export const DOCS_CONTROLS_URL = `${DOCS_URL}/playing/controls/`;
export const SECURITY_REPORT_URL = `${REPO_URL}/issues`;

export function lapReportUrl(lap: { driver: string; circuit: string; car: string; lapTime: string; lapId: string }): string {
  const what = `${lap.circuit} · ${lap.car} · ${lap.lapTime}`;
  const q = new URLSearchParams({
    title: `[Lap Issue] ${lap.driver} · ${what}`,
    body: `Driver: ${lap.driver}\nLap: ${what}\nLap id: ${lap.lapId}`,
  });
  return `${REPO_URL}/issues/new?${q.toString()}`;
}

/** Links shown as this fork's presence; the original author's accounts stay on the official site */
export const AUTHOR_LINKS = [
  { label: "Source", href: REPO_URL },
  { label: "LibreCorsa", href: UPSTREAM_URL },
] as const;

export const AUTHOR_PROFILES = [REPO_URL, UPSTREAM_REPO_URL] as const;
