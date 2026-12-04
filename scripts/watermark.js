// Usage: node scripts/watermark.js [onlyFile]   (run from the project folder)
// 1. Any public/works/*.jpg not yet in originals/works is treated as a new, clean
//    image and copied there first (so add new artworks to public/works, then run this).
// 2. Every original in originals/works gets originals/watermark.png in the bottom-right
//    corner and is written back to public/works. Never edit public/works copies directly.
const path = require("path");
const fs = require("fs");
const proj = path.join(__dirname, "..");
const only = process.argv[2];
const sharp = require(path.join(proj, "node_modules", "sharp"));

const pub = path.join(proj, "public", "works");
const orig = path.join(proj, "originals", "works");
const wmPath = path.join(proj, "originals", "watermark.png");
const OPACITY = 0.45;

(async () => {
  fs.mkdirSync(orig, { recursive: true });
  for (const f of fs.readdirSync(pub).filter((f) => f.endsWith(".jpg"))) {
    const dst = path.join(orig, f);
    if (!fs.existsSync(dst)) fs.copyFileSync(path.join(pub, f), dst);
  }

  // originals/watermark.png = logo figure + "WanguiArts" (Abril Fatface), transparent.
  const logo = fs.readFileSync(wmPath);

  const files = fs.readdirSync(orig).filter((f) => f.endsWith(".jpg") && (!only || f === only));
  for (const f of files) {
    const src = path.join(orig, f);
    const meta = await sharp(src).rotate().metadata();
    const rot = meta.orientation && meta.orientation >= 5;
    const W = rot ? meta.height : meta.width;
    const H = rot ? meta.width : meta.height;
    const short = Math.min(W, H);
    const wmW = Math.max(130, Math.round(short * 0.24));
    const margin = Math.round(short * 0.025);
    const wmBuf = await sharp(logo).resize({ width: wmW }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    for (let i = 3; i < wmBuf.data.length; i += 4) wmBuf.data[i] = Math.round(wmBuf.data[i] * OPACITY);
    const wm = await sharp(wmBuf.data, { raw: wmBuf.info }).png().toBuffer();
    const wmH = wmBuf.info.height;
    await sharp(src)
      .rotate()
      .composite([{ input: wm, left: W - wmW - margin, top: H - wmH - margin }])
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(path.join(pub, f));
  }
  console.log(`watermarked ${files.length} images`);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
