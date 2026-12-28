// The standalone server leaves these two folders out on purpose; put them beside it.
import { cpSync } from "node:fs";
cpSync("public", ".next/standalone/public", { recursive: true });
cpSync(".next/static", ".next/standalone/.next/static", { recursive: true });
