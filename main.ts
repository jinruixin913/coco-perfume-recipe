// The Coco Mademoiselle Copycat Perfume Recipe Contest — make.fun entry.
// Writes one short DIY inspired-by perfume recipe (at most 800 characters,
// the contest gate) to /output/entry.txt. Base-first, citrus last.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `"Mademoiselle at Home" — original inspired-by blend, 15 ml spray
Need: 15 ml spray bottle, pipette, 12 ml perfumer's alcohol (or 190-proof vodka), craft-store fragrance/essential oils below.
Twist: build base-first, citrus last, so the sparkle stays on top instead of sinking into the patchouli.
1. Base: white musk 6 drops, vanilla 5, patchouli 4, vetiver 2. Swirl 10 seconds.
2. Heart: May rose 5 drops, jasmine 4, lychee 3 — lychee is the bridge keeping the flowers juicy, not soapy.
3. Top: Sicilian (sweet) orange 6 drops, bergamot 5.
4. Add alcohol, cap, shake gently. Rest dark 24-48 hours, shake daily; wear after day two.
Patch-test first; avoid broken skin and sun right after spraying (citrus). Too sharp? +2 drops musk. Too sweet? +1 vetiver.`;

if ([...recipe].length > 800) {
  throw new Error("recipe is over 800 characters");
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
} catch {
  // Local runs without a writable /output still produce the entry file.
  writeFileSync("entry.txt", recipe + "\n", "utf8");
}
console.log(recipe);
