import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { execFile, spawn } from 'node:child_process';
import { promisify } from 'node:util';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const execFileAsync = promisify(execFile);
const require = createRequire(import.meta.url);
const { chromium } = require('/opt/homebrew/lib/node_modules/playwright');

const FORCE = process.argv.includes('--force');
const PROJECT_ROOT = '/Users/atlantik/Documents/PROJECTs with AGY/web-portfolio-atlantik';
const PUBLIC_ROOT = path.join(PROJECT_ROOT, 'public');
const MEDIA_ROOT = path.join(PUBLIC_ROOT, 'media');
const PHOTOSHOP_DIR = '/Users/atlantik/Documents/Adobe/Adobe Saves/Photoshop';
const PROFILE_SRC = '/Users/atlantik/Downloads/Foto Formal Atlantik.png';
const LOGO_DIR = path.join(PROJECT_ROOT, 'Logo Lan Portfolio');
const EBOOK_DIR = path.join(PROJECT_ROOT, 'Cover E-Book KKN');
const VIDEO_DIR = path.join(PROJECT_ROOT, 'Car Video Edited Portfolio');
const AVCONVERT_BIN = '/usr/bin/avconvert';
const QLMANAGE_BIN = '/usr/bin/qlmanage';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon'
};

const CAR_VIDEO_JOBS = [
  ['2025-after-movie', '2025 After Movie.mp4', '480p'],
  ['super-japan-505', 'Super Japan 505.mp4', '540p'],
  ['bimmer', 'bimmer.mp4', '480p'],
  ['m3-m4', 'M3 M4.mp4', '480p'],
  ['e92-blue', 'E92 Blue.mp4', '540p'],
  ['surreal', 'Surreal.mp4', '480p'],
  ['pna', 'PnA.mp4', '540p'],
  ['m3-kisses', 'M3 Kisses.mp4', '540p'],
  ['is300', 'is300.mp4', '540p'],
  ['time-trend', 'Time Trend.mp4', '540p'],
  [
    'rx7-lbwk',
    'Imagine all the people living life in peace. _ RX7 LBWK _ GTA 5 FiveM Cinematic _ Indonesia Freeroam.mp4',
    'copy'
  ],
  [
    'porsche-engineers',
    "The Porsche engineers know exactly what they're doing. __ #warkopfreeroam.mp4",
    'copy'
  ],
  [
    'bulls-and-horses',
    'can bulls and horses get along_ __ #warkopfreeroam w_ @hyperion-iwnl.mp4',
    'copy'
  ],
  ['limerence', 'Limerence. __ #warkopfreeroam.mp4', 'copy'],
  ['i-need-you', 'i need you even if it hurts. __ #warkopfreeroam.mp4', 'copy'],
  ['im-here', "i'm here if you need me. __ #warkopfreeroam.mp4", 'copy'],
  ['kiss-the-ground', 'kiss the ground. __ #warkopfreeroam.mp4', 'copy'],
  ['low-enough', 'low enough_ __ #assettocorsa.mp4', 'copy'],
  ['snazzy', 'Snazzy. _ #assettocorsa.mp4', 'copy'],
  ['stunning', 'stunning. _ #assettocorsa.mp4', 'copy'],
  ['timeless', 'timeless. _ #assettocorsa.mp4', 'copy']
];

async function fileReady(filePath) {
  if (FORCE) return false;
  try {
    const st = await fs.stat(filePath);
    return st.size > 0;
  } catch {
    return false;
  }
}

function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer(async (req, res) => {
      try {
        const cleanUrl = (req.url || '/').split('?')[0];
        const rel = decodeURIComponent(cleanUrl === '/' ? '/index.html' : cleanUrl);
        const fullPath = path.join(rootDir, rel);
        if (!fullPath.startsWith(rootDir)) {
          res.writeHead(403);
          res.end('Forbidden');
          return;
        }
        const data = await fs.readFile(fullPath);
        const ext = path.extname(fullPath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
        res.end(data);
      } catch {
        res.writeHead(404);
        res.end('Not found');
      }
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function convertImage(srcPath, outRelPath, resizeOpts, quality = 86) {
  const outPath = path.join(MEDIA_ROOT, outRelPath);
  if (await fileReady(outPath)) {
    const meta = await sharp(outPath).metadata();
    const st = await fs.stat(outPath);
    return {
      path: `/media/${outRelPath}`,
      width: meta.width,
      height: meta.height,
      bytes: st.size
    };
  }
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  let pipeline = sharp(srcPath);
  if (resizeOpts) {
    pipeline = pipeline.resize(resizeOpts);
  }
  const info = await pipeline.webp({ quality, effort: 5 }).toFile(outPath);
  return {
    path: `/media/${outRelPath}`,
    width: info.width,
    height: info.height,
    bytes: info.size
  };
}

async function extractLogoVariants() {
  const logoDirOut = path.join(MEDIA_ROOT, 'logo');
  await fs.mkdir(logoDirOut, { recursive: true });

  const configs = [
    {
      key: 'dark',
      src: path.join(LOGO_DIR, 'lan logo in dark mode.png'),
      outWebp: path.join(logoDirOut, 'lan-dark.webp'),
      outFav: path.join(PUBLIC_ROOT, 'favicon-dark.png'),
      fg: [244, 240, 232],
      invert: false
    },
    {
      key: 'light',
      src: path.join(LOGO_DIR, 'lan logo in light mode.png'),
      outWebp: path.join(logoDirOut, 'lan-light.webp'),
      outFav: path.join(PUBLIC_ROOT, 'favicon-light.png'),
      fg: [18, 18, 16],
      invert: true
    }
  ];

  const out = {};
  for (const cfg of configs) {
    if (!(await fileReady(cfg.outWebp))) {
      // Crop around the monochrome calligraphy bounding box and derive clean linear alpha
      const { data, info } = await sharp(cfg.src)
        .extract({ left: 145, top: 560, width: 1505, height: 965 })
        .raw()
        .toBuffer({ resolveWithObject: true });

      const rgba = Buffer.alloc(info.width * info.height * 4);
      const ch = info.channels;
      for (let p = 0; p < info.width * info.height; p++) {
        const si = p * ch;
        const di = p * 4;
        const lum = (data[si] + data[si + 1] + data[si + 2]) / 3;
        const rawAlpha = cfg.invert ? (225 - lum) / (225 - 34) : (lum - 34) / (225 - 34);
        const alpha = Math.max(0, Math.min(1, rawAlpha));
        rgba[di] = cfg.fg[0];
        rgba[di + 1] = cfg.fg[1];
        rgba[di + 2] = cfg.fg[2];
        rgba[di + 3] = Math.round(alpha * 255);
      }

      await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
        .resize({ width: 452, height: 290, fit: 'fill' })
        .webp({ quality: 94, alphaQuality: 100, effort: 5 })
        .toFile(cfg.outWebp);
    }

    if (!(await fileReady(cfg.outFav))) {
      await sharp(cfg.src).resize({ width: 128, height: 128 }).png({ compressionLevel: 9 }).toFile(cfg.outFav);
    }

    const meta = await sharp(cfg.outWebp).metadata();
    const st = await fs.stat(cfg.outWebp);
    out[cfg.key] = {
      path: `/media/logo/lan-${cfg.key}.webp`,
      width: meta.width,
      height: meta.height,
      bytes: st.size
    };
  }
  return out;
}

async function readMp4DurationSeconds(filePath) {
  const st = await fs.stat(filePath);
  const fh = await fs.open(filePath, 'r');
  try {
    const chunkSize = Math.min(st.size, 2 * 1024 * 1024);
    const head = Buffer.alloc(chunkSize);
    await fh.read(head, 0, chunkSize, 0);
    let idx = head.indexOf('mvhd');
    let buf = head;
    if (idx === -1 && st.size > chunkSize) {
      const tail = Buffer.alloc(chunkSize);
      await fh.read(tail, 0, chunkSize, st.size - chunkSize);
      idx = tail.indexOf('mvhd');
      buf = tail;
    }
    if (idx === -1) return 0;
    const ver = buf[idx + 4];
    if (ver === 0) {
      const ts = buf.readUInt32BE(idx + 16);
      const dur = buf.readUInt32BE(idx + 20);
      return ts ? dur / ts : 0;
    }
    const ts = buf.readUInt32BE(idx + 24);
    const durHi = buf.readUInt32BE(idx + 28);
    const durLo = buf.readUInt32BE(idx + 32);
    const dur = durHi * 2 ** 32 + durLo;
    return ts ? dur / ts : 0;
  } finally {
    await fh.close();
  }
}

async function extractVideoPoster(mp4Path, posterOutPath) {
  const tmpDir = path.join(path.dirname(posterOutPath), '.ql-tmp');
  await fs.mkdir(tmpDir, { recursive: true });
  await execFileAsync(QLMANAGE_BIN, ['-t', '-s', '960', '-o', tmpDir, mp4Path]);
  const generatedPng = path.join(tmpDir, `${path.basename(mp4Path)}.png`);
  const info = await sharp(generatedPng).webp({ quality: 82, effort: 5 }).toFile(posterOutPath);
  await fs.rm(generatedPng, { force: true });
  return { width: info.width, height: info.height };
}

async function prepareCarVideos() {
  const outDir = path.join(MEDIA_ROOT, 'videos');
  const posterDir = path.join(outDir, 'posters');
  await fs.mkdir(posterDir, { recursive: true });

  const results = {};
  for (const [slug, filename, mode] of CAR_VIDEO_JOBS) {
    const srcPath = path.join(VIDEO_DIR, filename);
    const outMp4 = path.join(outDir, `${slug}.mp4`);
    const outPoster = path.join(posterDir, `${slug}.webp`);

    if (!(await fileReady(outMp4))) {
      console.log(`[video] processing ${slug} (${mode})...`);
      if (mode === '480p') {
        const tmpM4v = path.join(outDir, `${slug}.tmp.m4v`);
        await execFileAsync(AVCONVERT_BIN, [
          '-s',
          srcPath,
          '-p',
          'PresetAppleM4V480pSD',
          '-o',
          tmpM4v,
          '--replace'
        ]);
        await fs.rename(tmpM4v, outMp4);
      } else if (mode === '540p') {
        await execFileAsync(AVCONVERT_BIN, [
          '-s',
          srcPath,
          '-p',
          'Preset960x540',
          '-o',
          outMp4,
          '--replace'
        ]);
      } else {
        await fs.copyFile(srcPath, outMp4);
      }
    }

    let dims;
    if (await fileReady(outPoster)) {
      const meta = await sharp(outPoster).metadata();
      dims = { width: meta.width, height: meta.height };
    } else {
      dims = await extractVideoPoster(outMp4, outPoster);
    }

    const st = await fs.stat(outMp4);
    const duration = await readMp4DurationSeconds(outMp4);
    results[slug] = {
      src: `/media/videos/${slug}.mp4`,
      poster: `/media/videos/posters/${slug}.webp`,
      width: dims.width,
      height: dims.height,
      duration: Math.round(duration),
      bytes: st.size
    };
  }
  return results;
}

async function run() {
  const manifest = {};

  manifest.logo = await extractLogoVariants();

  manifest.profile = await convertImage(
    PROFILE_SRC,
    'profile/atlantik-portrait.webp',
    { width: 900, height: 1200, fit: 'cover' },
    88
  );

  const posterJobs = [
    ['lambo-st-evo2-1', PHOTOSHOP_DIR, 'Lambo ST EVO2 1.png', { width: 1080, height: 1350, fit: 'fill' }],
    ['lambo-st-evo2-2', PHOTOSHOP_DIR, 'Lambo ST EVO2 2.png', { width: 1080, height: 1350, fit: 'fill' }],
    ['lambo-st-evo2-3', PHOTOSHOP_DIR, 'Lambo ST EVO2 3.png', { width: 1080, height: 1350, fit: 'fill' }],
    ['lambo-st-evo2-4', PHOTOSHOP_DIR, 'Lambo ST EVO2 4.png', { width: 1080, height: 1350, fit: 'fill' }],
    ['lambo-st-evo2-5', PHOTOSHOP_DIR, 'Lambo ST EVO2 5.png', { width: 1080, height: 1350, fit: 'fill' }],
    ['bmw-m4-csl-front', PHOTOSHOP_DIR, 'M4CSL.png', { width: 1200, withoutEnlargement: true }],
    ['bmw-m4-csl-back', PHOTOSHOP_DIR, 'M4 CSL Back Cover.png', { width: 1200, withoutEnlargement: true }],
    ['amg-gt-bs-front', PHOTOSHOP_DIR, 'Mercedes AMG GT Black Series.png', { width: 1200, withoutEnlargement: true }],
    [
      'amg-gt-bs-back',
      PHOTOSHOP_DIR,
      'Mercedes AMG GT Black Series Back Cover.png',
      { width: 1200, withoutEnlargement: true }
    ],
    ['porsche-gt3-rs', PHOTOSHOP_DIR, 'PorscheGT3RS.png', { width: 1200, withoutEnlargement: true }],
    ['mclaren-765lt', PHOTOSHOP_DIR, '765LT.png', { width: 1200, withoutEnlargement: true }],
    ['ferrari-458-lbwk', PHOTOSHOP_DIR, 'Ferrari458LBWorks.png', { width: 1200, withoutEnlargement: true }],
    ['mazda-787b', PHOTOSHOP_DIR, 'draft_rx787b.png', { width: 1200, withoutEnlargement: true }],
    ['kkn-ebook-front', EBOOK_DIR, 'Depan.png', { width: 1200, withoutEnlargement: true }],
    ['kkn-ebook-back', EBOOK_DIR, 'Belakang.png', { width: 1200, withoutEnlargement: true }]
  ];

  manifest.posters = {};
  for (const [key, dir, filename, resizeOpts] of posterJobs) {
    manifest.posters[key] = await convertImage(
      path.join(dir, filename),
      `posters/${key}.webp`,
      resizeOpts,
      key.startsWith('kkn-ebook') ? 88 : 86
    );
  }

  manifest.projects = {};
  const projectKeys = [
    ['pusaka-kemenag', '/Users/atlantik/Documents/PROJECTs with AGY/Project UI:UX Pusaka', '/index.html'],
    ['pusaka-design-system', '/Users/atlantik/Documents/PROJECTs with AGY/Project UI:UX Pusaka', '/design-system.html'],
    ['neraca-aljabar', '/Users/atlantik/Documents/PROJECTs with AGY/equality-explorer', '/index.html']
  ];
  const needsCapture = [];
  for (const item of projectKeys) {
    const outPath = path.join(MEDIA_ROOT, `projects/${item[0]}.webp`);
    if (await fileReady(outPath)) {
      const meta = await sharp(outPath).metadata();
      const st = await fs.stat(outPath);
      manifest.projects[item[0]] = {
        path: `/media/projects/${item[0]}.webp`,
        width: meta.width,
        height: meta.height,
        bytes: st.size
      };
    } else {
      needsCapture.push(item);
    }
  }

  if (needsCapture.length > 0) {
    const pusakaSrv = await startStaticServer('/Users/atlantik/Documents/PROJECTs with AGY/Project UI:UX Pusaka');
    const neracaSrv = await startStaticServer('/Users/atlantik/Documents/PROJECTs with AGY/equality-explorer');
    const browser = await chromium.launch({ headless: true });
    try {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
      const page = await context.newPage();
      await fs.mkdir(path.join(MEDIA_ROOT, 'projects'), { recursive: true });
      for (const [key, dir, relUrl] of needsCapture) {
        const port = dir.includes('Pusaka') ? pusakaSrv.port : neracaSrv.port;
        await page.goto(`http://127.0.0.1:${port}${relUrl}`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(500);
        const pngBuf = await page.screenshot({ type: 'png', fullPage: false });
        const outPath = path.join(MEDIA_ROOT, `projects/${key}.webp`);
        const info = await sharp(pngBuf).webp({ quality: 88, effort: 5 }).toFile(outPath);
        manifest.projects[key] = {
          path: `/media/projects/${key}.webp`,
          width: info.width,
          height: info.height,
          bytes: info.size
        };
      }
      await context.close();
    } finally {
      await browser.close();
      pusakaSrv.server.close();
      neracaSrv.server.close();
    }
  }

  const epubOut = path.join(MEDIA_ROOT, 'projects/epub-arab-to-video.webp');
  if (await fileReady(epubOut)) {
    const meta = await sharp(epubOut).metadata();
    const st = await fs.stat(epubOut);
    manifest.projects['epub-arab-to-video'] = {
      path: '/media/projects/epub-arab-to-video.webp',
      width: meta.width,
      height: meta.height,
      bytes: st.size
    };
  } else {
    // Render the exact UI markup & palette from /Users/atlantik/Documents/Project Code/epub-arab-to-video/frontend/app/page.tsx
    const epubHtml = `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>
      *{box-sizing:border-box;margin:0;padding:0}
      body{background:#0a1628;color:#f5e6c8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;min-height:760px}
      .hdr{text-align:center;padding:38px 24px;border-bottom:1px solid #b48c3c}
      .basmalah{font-size:32px;margin-bottom:8px;color:#f5e6c8}
      h1{font-size:26px;font-weight:700;color:#d4a843;letter-spacing:-0.01em}
      .sub{font-size:14px;color:#a89070;margin-top:6px}
      .wrap{max-width:580px;margin:44px auto 0;padding:0 16px;display:flex;flex-direction:column;gap:24px}
      .drop{border:2px dashed #b48c3c;border-radius:12px;padding:34px 24px;text-align:center;background:#112039}
      .drop-t{color:#d4a843;font-size:16px;font-weight:600;margin-bottom:6px}
      .drop-s{color:#a89070;font-size:14px}
      .lbl{display:block;margin-bottom:8px;color:#d4a843;font-weight:600;font-size:15px}
      .sel{width:100%;background:#1a2a45;border:1px solid #b48c3c;border-radius:8px;padding:13px 16px;color:#f5e6c8;font-size:15px}
      .btn{width:100%;background:#b48c3c;color:#0a1628;font-weight:700;font-size:16px;padding:16px;border-radius:12px;border:0;text-align:center}
      .prog-bg{width:100%;background:#1a2a45;border-radius:999px;height:10px;overflow:hidden}
      .prog-fill{width:68%;background:#d4a843;height:100%}
      .prog-txt{text-align:center;font-size:13px;color:#a89070;margin-top:8px}
      .ftr{text-align:center;color:#4a6080;font-size:12px;margin-top:44px;padding-bottom:24px}
    </style></head><body>
      <header class="hdr">
        <p class="basmalah">﷽</p>
        <h1>Sistem Konversi EPUB Arab &rarr; Video</h1>
        <p class="sub">Lintas Atlantik Mannawang | 11230910000088</p>
      </header>
      <div class="wrap">
        <div class="drop">
          <p class="drop-t">Kitab_Al_Adab_Al_Mufrad.epub</p>
          <p class="drop-s">Klik untuk upload file EPUB Arab (.epub)</p>
        </div>
        <div>
          <label class="lbl">Bahasa Terjemahan (7 Bahasa Target)</label>
          <div class="sel">Bahasa Indonesia (ID) / English / Arabic / Japanese / Korean / French / German</div>
        </div>
        <div class="btn">Konversi ke Video (.mp4)</div>
        <div>
          <div class="prog-bg"><div class="prog-fill"></div></div>
          <p class="prog-txt">Menerjemahkan dengan Gemini Flash Lite &amp; sintesis narasi ElevenLabs (68%)</p>
        </div>
      </div>
      <footer class="ftr">Powered by Gemini 3.1 Flash Lite + ElevenLabs + FFmpeg</footer>
    </body></html>`;
    const browser = await chromium.launch({ headless: true });
    try {
      const context = await browser.newContext({ viewport: { width: 1280, height: 760 }, deviceScaleFactor: 1 });
      const page = await context.newPage();
      await page.setContent(epubHtml, { waitUntil: 'load' });
      const pngBuf = await page.screenshot({ type: 'png', fullPage: false });
      await fs.mkdir(path.dirname(epubOut), { recursive: true });
      const info = await sharp(pngBuf).webp({ quality: 88, effort: 5 }).toFile(epubOut);
      manifest.projects['epub-arab-to-video'] = {
        path: '/media/projects/epub-arab-to-video.webp',
        width: info.width,
        height: info.height,
        bytes: info.size
      };
      await context.close();
    } finally {
      await browser.close();
    }
  }

  manifest.videos = await prepareCarVideos();

  await fs.writeFile(path.join(MEDIA_ROOT, 'manifest.json'), JSON.stringify(manifest, null, 2));
  console.log('Media preparation complete. Logos, KKN E-Book covers, and 21 car videos ready.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
