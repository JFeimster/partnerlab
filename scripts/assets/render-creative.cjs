#!/usr/bin/env node
// Render one local creative instance with the repository's existing Playwright dependency.
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

async function main() {
  const args = process.argv.slice(2);
  if (args.length !== 4 || args[0] !== '--instance' || args[2] !== '--out') throw Error('Usage: node scripts/assets/render-creative.cjs --instance instance.json --out output.png');
  const root = path.resolve(__dirname, '../../../PartnerLab Creative Production');
  const config = JSON.parse(fs.readFileSync(path.resolve(args[1]), 'utf8'));
  const profiles = JSON.parse(fs.readFileSync(path.join(root, 'config/output-profiles.json'), 'utf8'));
  const profile = profiles.find(p => p.id === config.profile_id);
  if (!profile || profile.template !== config.template_id || !profile.width || !profile.height || profile.duration_seconds !== 0) throw Error('Select a matching static profile with fixed dimensions. Motion and vector profiles are not supported.');
  if (!/^[a-z-]+$/.test(config.template_id) || !config.content || typeof config.content.headline !== 'string' || !config.content.headline.trim() || typeof config.content.source_reference !== 'string' || !config.content.source_reference.trim()) throw Error('Instance requires a valid template_id, headline and source_reference.');
  const output = path.resolve(args[3]);
  if (!output.toLowerCase().endsWith('.png')) throw Error('Only PNG output is supported.');
  if (fs.existsSync(output)) throw Error('Output exists; choose a new path.');
  const template = path.join(root, 'templates', config.template_id, 'template.html');
  const candidates = [process.env.PARTNERLAB_CHROMIUM, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].filter(Boolean);
  const executablePath = candidates.find(p => fs.existsSync(p));
  const browser = await chromium.launch({headless: true, ...(executablePath ? {executablePath} : {})});
  try {
    const page = await browser.newPage({viewport: {width: profile.width, height: profile.height}, deviceScaleFactor: 1});
    await page.route('**/*', route => { const u = route.request().url(); return u.startsWith('file:') || u.startsWith('data:') ? route.continue() : route.abort(); });
    await page.goto(pathToFileURL(template).href);
    await page.evaluate(content => {
      for (const [selector, value] of [['h1', content.headline], ['p', content.subhead], ['.kicker', content.eyebrow], ['.cta', content.cta]]) {
        const el = document.querySelector(selector); if (el && value !== undefined) el.textContent = String(value);
      }
      const frame = document.querySelector('.frame'); frame.style.height = '100vh'; frame.style.aspectRatio = 'auto';
    }, config.content);
    await page.evaluate(() => document.fonts.ready);
    fs.mkdirSync(path.dirname(output), {recursive: true});
    await page.screenshot({path: output, type: 'png'});
    console.log(`Rendered ${profile.id} (${profile.width}x${profile.height}) to ${output}`);
  } finally { await browser.close(); }
}
main().catch(e => { console.error(e.message); process.exitCode = 1; });
