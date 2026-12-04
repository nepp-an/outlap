import type { Metadata } from "next";
import { NOINDEX_ROBOTS } from "@/lib/site";
import { notFound } from "next/navigation";
import { HudHarness } from "./HudHarness";

export const metadata: Metadata = {
  title: "HUD test",
  robots: NOINDEX_ROBOTS,
};

/** One HUD layout over a still game frame, fed a fixed moment of a session (hud-fixture.ts). Development only. */
export default function HudTestPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <HudHarness />;
}
