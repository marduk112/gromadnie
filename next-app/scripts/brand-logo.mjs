// The deployment's own mark: "gromadka", a flock of seven dots of different sizes around the largest.
// Writes the icons and mail headers in public/, the phone app's images in mobile/assets/, and prints
// the outline for lib/qr/mark.ts.
//
//   cd next-app && node scripts/brand-logo.mjs
//
// sharp comes with Next; it is not a dependency of its own here.
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const sharp = createRequire(require.resolve("next/package.json"))("sharp");
const NAME = process.env.NEXT_PUBLIC_THETA_BRAND_NAME || "Gromadnie";

// Straight segments only, in a 512 x 512 space (the contract of lib/qr/mark.ts).
const at = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
const arc = (cx, cy, r, from, to, steps) =>
  Array.from({ length: steps + 1 }, (_, i) => at(cx, cy, r, from + ((to - from) * i) / steps));
const outline = (points) => "M" + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L") + "Z";

// Seven dots that do not touch (overlapping parts would cut holes under `evenodd`): x, y, radius.
const DOTS = [
  [256, 256, 78], [256, 98, 58], [398, 186, 46], [390, 350, 62], [240, 420, 44], [110, 338, 56], [118, 170, 48],
];
const parts = DOTS.map(([x, y, r]) => arc(x, y, r, 0, 360, 48).slice(0, -1));

const all = parts.flat();
const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
const box = { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
const path = parts.map(outline).join("");

const cx = (box.x0 + box.x1) / 2, cy = (box.y0 + box.y1) / 2;
const side = Math.max(box.x1 - box.x0, box.y1 - box.y0);
/** The mark centred in a `size` square, filling `share` of it. */
const glyph = (size, share, fill) =>
  `<path fill="${fill}" fill-rule="evenodd" transform="translate(${size / 2} ${size / 2}) scale(${(size * share) / side}) translate(${-cx} ${-cy})" d="${path}"/>`;
const svg = (w, h, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`);
const png = (source) => sharp(source).png().toBuffer();

const VIOLET = "#6e31ff";
const tile = (size) =>
  svg(size, size, `<rect width="${size}" height="${size}" fill="${VIOLET}"/>${glyph(size, 0.68, "#fff")}`);

const out = new URL("../public/", import.meta.url);
const save = (name, data) => writeFileSync(new URL(name, out), data);

// In the app: one colour on nothing, as ThetaMark inverts it on dark ground.
save("favicon.png", await png(svg(342, 342, glyph(342, 0.96, "#000"))));
for (const size of [16, 32, 180, 192, 512]) save(`icon-${size}.png`, await png(tile(size)));

// One 32 px PNG in an ICO wrapper.
const small = await png(tile(32));
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(1, 4);
head.writeUInt8(32, 6);
head.writeUInt8(32, 7);
head.writeUInt16LE(1, 10);
head.writeUInt16LE(32, 12);
head.writeUInt32LE(small.length, 14);
head.writeUInt32LE(22, 18);
const ico = Buffer.concat([head, small]);
save("favicon.ico", ico);
writeFileSync(new URL("../app/favicon.ico", import.meta.url), ico);

// The mail headers, at the size and names backend/src/modules/mail/templates.ts expects.
const header = (ground, mark, word) =>
  svg(
    468,
    120,
    `<rect width="468" height="120" fill="${ground}"/>` +
      `<g transform="translate(40 18)">${glyph(84, 1, mark)}</g>` +
      `<text x="146" y="80" font-family="Helvetica Neue, Arial, sans-serif" font-weight="700" font-size="58" fill="${word}">${NAME}</text>`,
  );
for (const [suffix, args] of [["", ["#f3f4f6", "#000", VIOLET]], ["-dark", ["#030712", "#f9fafb", "#a78bfa"]]]) {
  const image = await png(header(...args));
  save(`email-header${suffix}-2.png`, image);
  save(`email-header${suffix}.png`, image);
}

// The phone app's images, under upstream's file names, so app.json and the screens need no change.
const app = (name, data) => writeFileSync(new URL(`../../mobile/assets/${name}`, import.meta.url), data);
const bare = (size, share, fill) => png(svg(size, size, glyph(size, share, fill)));
app("icon.png", await sharp(tile(1024)).flatten({ background: VIOLET }).png().toBuffer());
app("icon.icon/Assets/theta.svg", svg(1024, 1024, glyph(1024, 0.7, "#000000")));
// Adaptive icons keep only the middle of the square, on the violet app.brand.js names.
app("android-icon-foreground.png", await bare(1024, 0.55, "#fff"));
app("android-icon-monochrome.png", await bare(1024, 0.55, "#000"));
app("splash-icon.png", await bare(1024, 0.9, VIOLET));
app("splash-icon-dark.png", await bare(1024, 0.9, "#fff"));
app("notification-icon.png", await bare(96, 0.92, "#fff"));
app("glyph@3x.png", await bare(84, 0.96, "#000"));
app(
  "wordmark@3x.png",
  await png(svg(440, 216, `<text x="220" y="136" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-weight="700" font-size="78" fill="${VIOLET}">${NAME}</text>`)),
);

console.log(path);
console.log(JSON.stringify({ cx: +cx.toFixed(1), cy: +cy.toFixed(1), width: Math.ceil(box.x1 - box.x0), height: Math.ceil(box.y1 - box.y0) }));

// A sheet to look at: the mark, the icon and both headers.
const preview = process.argv[2];
if (preview) {
  const read = (n) => readFileSync(new URL(n, out));
  await sharp(svg(1000, 420, `<rect width="1000" height="420" fill="#fff"/>`))
    .composite([
      { input: read("favicon.png"), left: 40, top: 20 },
      { input: await sharp(read("icon-512.png")).resize(342, 342).toBuffer(), left: 430, top: 20 },
      { input: read("icon-32.png"), left: 820, top: 40 },
      { input: read("icon-16.png"), left: 880, top: 48 },
      { input: await sharp(read("email-header-2.png")).resize(312).toBuffer(), left: 40, top: 370 - 40 },
      { input: await sharp(read("email-header-dark-2.png")).resize(312).toBuffer(), left: 430, top: 370 - 40 },
    ])
    .png()
    .toFile(preview);
}
