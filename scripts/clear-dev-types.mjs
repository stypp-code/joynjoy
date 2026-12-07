// Before `next build`: remove the route types that `next dev` writes to .next/dev/types.
// The dev server also types the /admin mock-up (dev-only, see next.config.ts), so leftover dev
// types would clash with the production route list during the build's type check.
import { rmSync } from "node:fs";

rmSync(new URL("../.next/dev/types", import.meta.url), { recursive: true, force: true });
