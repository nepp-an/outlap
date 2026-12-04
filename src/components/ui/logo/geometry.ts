/**
 * Outlap mark: a circuit-shaped ring on a rounded badge, plus the wordmark proportions
 * used by the in-app logo and `scripts/site/build-outlap-brand.mjs`.
 *
 * This is a new, independent mark. It is not a recolour or reshape of the upstream
 * LibreCorsa LC emblem, and the official logo geometry is not kept in this file.
 */

export const LOGO_SLANT_DEG = 0;

export const LOGO_COLORS = {
  ink: "#10161F",
  inkEdge: "#3A4554",
  amber: "#E8A317",
  cream: "#F3EDE3",
  copper: "#C46B2D",
  // Kept as aliases so existing UI tone helpers can compile if they still import these names.
  chalk: "#F3EDE3",
  volt: "#E8A317",
  void: "#10161F",
  cyan: "#C46B2D",
  crimson: "#C46B2D",
  slate: "#8B93A3",
  badgeTop: "#171E28",
  badgeBottom: "#0C1016",
  badgeEdge: "#3A4554",
  voltLight: "#F2C14A",
  voltDeep: "#C46B2D",
} as const;

export const EMBLEM_SIZE = 128;
export const EMBLEM_VIEWBOX = "0 0 128 128";
export const EMBLEM_TIGHT_VIEWBOX = "6 6 116 116";
export const SMALL_EMBLEM_BELOW_PX = 32;

export type LogoTone = "on-dark" | "on-light" | "mono";

/** A stadium-shaped circuit ring (outer and inner), used as the Outlap emblem. */
export const TRACK_RING_D =
  "M36 40 C24 40 16 50 16 64 C16 78 24 88 36 88 L92 88 C104 88 112 78 112 64 C112 50 104 40 92 40 Z M36 54 C32 54 28 58 28 64 C28 70 32 74 36 74 L92 74 C96 74 100 70 100 64 C100 58 96 54 92 54 Z";

/** Start/finish mark across the right-hand apex of the circuit. */
export const FINISH_D = "M96 44 L96 84";

export const LOGO_TAGLINE = "Unofficial fork of LibreCorsa";
