// Renders the social preview images (1200 × 630) in public/blog/og/ with the
// current wordmark. Run with `node scripts/render-og-images.mjs` from frontend/.
// Uses the Playwright Chromium that is installed on the machine.
import { execSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// Playwright is not a project dependency; use a local install if present, else the global one.
const { chromium } = await import("playwright").catch(() => {
  const globalRoot = execSync("npm root -g", { encoding: "utf8" }).trim();
  return import(pathToFileURL(path.join(globalRoot, "playwright", "index.mjs")).href);
});

const OUT_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "blog", "og");

const ICONS = {
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  dumbbell: '<path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/>',
  shield: '<path d="M12 3 5 6v5c0 4.8 2.8 8.3 7 10 4.2-1.7 7-5.2 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  heart: '<path d="M20.8 5.8a5 5 0 0 0-7.1 0L12 7.5l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21l8.8-8.1a5 5 0 0 0 0-7.1Z"/>',
};

const PILLS = [
  ["Ziel", "target", "#8fe08a"],
  ["Stand", "pulse", "#cfe7f5"],
  ["Alltag", "calendar", "#f9c9a3"],
  ["Ausstattung", "dumbbell", "#9fd96a"],
  ["Körper", "shield", "#cfe7f5"],
  ["Vorlieben", "heart", "#f9c9a3"],
];

const IMAGES = [
  { file: "default.jpg", eyebrow: "Dein persönlicher Trainings-Check", title: "Dein Plan beginnt mit dir." },
  {
    file: "individueller-trainingsplan.jpg",
    eyebrow: "Blog · Trainingsplanung",
    title: "Individueller Trainingsplan: Was ein guter Plan über dich wissen muss",
  },
];

const icon = (name) =>
  `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;

const html = ({ eyebrow, title }) => `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; font-family: Inter, "Avenir Next", "Segoe UI", sans-serif; color: #11302e;
    background: linear-gradient(135deg, #f6f5ef 0%, #e8f3dc 45%, #d7edc7 100%); }
  .page { position: relative; height: 100%; padding: 64px 72px 56px; display: flex; flex-direction: column; }
  .brand { font-size: 44px; letter-spacing: -0.02em; line-height: 1; }
  .brand b { font-weight: 800; } .brand span { font-weight: 400; }
  .eyebrow { margin-top: 76px; font-size: 20px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: #2f6a56; }
  h1 { margin-top: 12px; font-size: 70px; font-weight: 800; letter-spacing: -0.035em; line-height: 1.04; max-width: 1000px; text-wrap: balance; }
  .pills { position: absolute; left: 72px; bottom: 56px; display: flex; gap: 14px; }
  .pill { display: flex; align-items: center; gap: 12px; padding: 10px 22px 10px 10px; border-radius: 999px; background: #fff;
    box-shadow: 0 10px 30px rgba(17, 48, 46, 0.08); font-size: 21px; font-weight: 700; white-space: nowrap; }
  .pill i { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; color: #11302e; }
</style></head><body><div class="page">
  <div class="brand"><b>Trainings</b><span>logik</span></div>
  <div class="eyebrow">${eyebrow}</div>
  <h1>${title}</h1>
  <div class="pills">${PILLS.map(([label, name, bg]) => `<div class="pill"><i style="background:${bg}">${icon(name)}</i>${label}</div>`).join("")}</div>
</div></body></html>`;

mkdirSync(OUT_DIR, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const image of IMAGES) {
  await page.setContent(html(image), { waitUntil: "load" });
  await page.screenshot({ path: path.join(OUT_DIR, image.file), type: "jpeg", quality: 90 });
  console.log("wrote", image.file);
}
await browser.close();
