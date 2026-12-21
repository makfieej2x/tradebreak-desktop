// Renders the app icons to the 1024px PNGs electron-builder needs: build/icon.svg for Windows and Linux,
// build/icon-mac.svg for macOS (same icon with the margin Apple's icon grid expects).
import { readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

for (const name of ["icon", "icon-mac"]) {
  const svg = readFileSync(new URL(`../build/${name}.svg`, import.meta.url));
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1024 } }).render().asPng();
  writeFileSync(new URL(`../build/${name}.png`, import.meta.url), png);
  console.log(`build/${name}.png written (${png.length} bytes)`);
}
