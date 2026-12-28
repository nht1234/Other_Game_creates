// node render.mjs [출력.mp4]            → 전체 영상 렌더링 (Playwright + ffmpeg 필요)
// node render.mjs --shots 1.5,9 폴더   → 해당 시각의 정지 화면만 저장
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const here = path.dirname(fileURLToPath(import.meta.url)), FPS = 60, WORKERS = 4;
const browser = await chromium.launch();
async function open() {
  const p = await browser.newPage(); p.on('pageerror', e => { console.error(e); process.exit(1); });
  await p.goto('file://' + path.join(here, 'index.html')); await p.evaluate(() => window.ready); return p;
}
const grab = (p, t, type) => p.evaluate(([t, type]) => { Tofu.drawFrame(ctx, t); return document.getElementById('c').toDataURL(type, 0.97).split(',')[1]; }, [t, type]).then(s => Buffer.from(s, 'base64'));

if (process.argv[2] === '--shots') {
  const dir = process.argv[4] || 'shots'; mkdirSync(dir, { recursive: true }); const p = await open();
  for (const t of process.argv[3].split(',')) writeFileSync(path.join(dir, `${t.padStart(5, '0')}.png`), await grab(p, +t, 'image/png'));
} else {
  const out = path.resolve(process.argv[2] || path.join(here, 'tofu-run.mp4')), wav = out + '.wav';
  const pages = await Promise.all(Array.from({ length: WORKERS }, open));
  const pcm = Buffer.from(await pages[0].evaluate(() => { const { data } = TofuAudio.synth(Tofu), b = new Uint8Array(Int16Array.from(data, v => v * 32767).buffer); let s = ''; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode(...b.subarray(i, i + 32768)); return btoa(s); }), 'base64');
  const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(44100, 24); h.writeUInt32LE(88200, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
  writeFileSync(wav, Buffer.concat([h, pcm]));
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', FPS, '-i', '-', '-i', wav, '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-ac', '2', '-movflags', '+faststart', '-shortest', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = (await pages[0].evaluate(() => Tofu.DUR)) * FPS;
  for (let i = 0; i < total; i += WORKERS) {
    const fr = await Promise.all(pages.map((p, k) => i + k < total ? grab(p, (i + k) / FPS, 'image/jpeg') : null));
    for (const f of fr) if (f && !ff.stdin.write(f)) await once(ff.stdin, 'drain');
    if (i % 240 === 0) console.log(`${i}/${total}`);
  }
  ff.stdin.end(); const [code] = await once(ff, 'close'); rmSync(wav);
  if (code) { console.error('ffmpeg 실패', code); process.exit(code); } console.log('완성:', out);
}
await browser.close();
