/**
 * Historical entry: `npm run brand` now runs `scripts/site/build-outlap-brand.mjs`,
 * which writes the Outlap marks (not the upstream LibreCorsa LC emblem).
 */
import { spawnSync } from "node:child_process";

const result = spawnSync(process.execPath, ["scripts/site/build-outlap-brand.mjs"], { stdio: "inherit" });
process.exit(result.status ?? 1);
