// The standalone server leaves these two folders out on purpose; put them beside it.
// Vercel builds have no standalone folder, so there is nothing to do.
import { cpSync, existsSync } from "node:fs";
if (!existsSync(".next/standalone")) process.exit(0);
cpSync("public", ".next/standalone/public", { recursive: true });
cpSync(".next/static", ".next/standalone/.next/static", { recursive: true });
