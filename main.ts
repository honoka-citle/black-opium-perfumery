import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Kitchen Perfumery: an inspired-by Black Opium recipe.
// Coffee and vanilla carry the batch; the florals and pear are kept
// small so they lift the top without turning it into a cafe drink,
// and patchouli/cedar ground the base. Under 1000 characters.
const lines = [
  "Midnight Coffee-Vanilla (inspired-by, ~100g batch)",
  "Weigh on a 0.1g scale: perfumer's alcohol 82.0g; coffee absolute (or strong coffee tincture) 4.5g; vanilla absolute/extract 5.0g; jasmine absolute 1.2g; orange blossom absolute 0.8g; pear accord 1.5g; pink pepper oil 0.4g; patchouli oil 2.0g; cedarwood oil 1.6g; benzoin resinoid 1.0g.",
  "Mix: dissolve benzoin, patchouli and cedar in the alcohol first; add coffee and vanilla; then jasmine, orange blossom and pear; pink pepper last. Stir and seal in dark glass.",
  "Macerate 3 weeks cool and dark, shaking daily in week 1; chill 24h, coffee-filter, then cure 1 more week before wearing. The coffee stays dark and bitter against the vanilla, so it reads as a deep gourmand, not dessert.",
  "Patch test: 1 drop on the inner elbow, wait 24h; stop if red or itchy. Avoid eyes and broken skin; keep from flame and children. An original home blend, not the proprietary formula.",
];

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), lines.join("\n") + "\n");
