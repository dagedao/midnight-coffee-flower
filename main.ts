// Midnight Coffee Flower — a beginner DIY perfume recipe entry.
// entry.txt holds the weighed recipe; this program copies it out.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const recipeFolder = dirname(fileURLToPath(import.meta.url));
const servingTray = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// No servers, no steeping: copy the recipe and leave at once.
mkdirSync(servingTray, { recursive: true });
copyFileSync(join(recipeFolder, "entry.txt"), join(servingTray, "entry.txt"));
console.log("entry.txt delivered: weigh, macerate, patch-test.");
