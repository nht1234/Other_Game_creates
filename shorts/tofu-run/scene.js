// 두부런 — 모든 프레임은 시간 t(초)만으로 결정됩니다. drawFrame(ctx, t)
(function (root) {
  const W = 270, H = 480, S = 4, GY = 350, DUR = 30;
  const INK = '#33232b';

  // ───────── 대본: 프롬프트와 AI 답변 (여기만 고쳐도 내용이 바뀝니다) ─────────
  const CHAT = [
    { from: 0.0,  type: 0.15, send: 1.1,  user: '게임 만들어줘',   ai: [[1.35, '완벽한 게임입니다!']] },
    { from: 3.1,  type: 3.2,  send: 4.0,  user: '좀 예쁘게 해줘',  ai: [[4.3, '예쁨을 추가했습니다!']] },
    { from: 6.0,  type: 6.1,  send: 6.9,  user: '점프하게 해줘',   ai: [[7.15, '점프력 9999 적용!'], [9.9, '착지는 요청에 없어서…']] },
    { from: 11.0, type: 11.1, send: 11.8, user: '적도 넣어줘',     ai: [[12.05, '적 1마리 추가!'], [12.95, '적 128마리 추가!']] },
    { from: 15.0, type: 15.1, send: 15.8, user: '버그 고쳐줘',     ai: [[16.05, '모두 고쳤습니다!'], [17.2, '새 버그: 중력 반대']] },
    { from: 18.9, type: 19.0, send: 19.9, user: '제발 제대로 해줘', ai: [[20.1, '이번엔 진짜입니다!']] },
    { from: 24.9, type: 25.0, send: 25.7, user: '엔딩도 넣어줘',   ai: [[25.95, '해피 엔딩 추가!'], [28.3, '두부찌개 완성!']] },
  ];
  // 다른 파일(소리)과 공유하는 사건 시각
  const EV = { land: 1.6, paint: 4.0, launch: 7.4, apex: 8.5, fall: 9.1, slam: 9.7, chili1: 12.0, rain: 12.7, fix: 16.0, flip: 16.8, game: 20.0,
    jumps: [[21.0, 21.6], [22.2, 22.9], [23.3, 23.75], [23.75, 24.35]], stomp: 23.75, pot: 26.0, dive: 26.95, plop: 27.75 };

  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const prog = (t, a, b) => clamp((t - a) / (b - a));
  const mix = (a, b, u) => a + (b - a) * u;
  const outCubic = u => 1 - (1 - u) ** 3;
  const outBack = u => 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2;
  const rnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

  const low = root.document.createElement('canvas'); low.width = W; low.height = H;
  const tmp = root.document.createElement('canvas'); tmp.width = W; tmp.height = H;
  const g = low.getContext('2d'), tg = tmp.getContext('2d');
  const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };

  // 행 단위 [x, 너비] 목록으로 외곽선 있는 도형을 그린다
  function blob(rows, x, y, fill, shade, lite) {
    x = Math.round(x); y = Math.round(y);
    rows.forEach(([a, w], i) => { R(x + a - 1, y + i, w + 2, 1, INK); R(x + a, y + i - 1, w, 3, INK); });
    rows.forEach(([a, w], i) => {
      R(x + a, y + i, w, 1, fill);
      const s = Math.max(1, Math.round(w * 0.2));
      R(x + a + w - s, y + i, s, 1, shade);
      if (lite && i > 2 && i < rows.length * 0.55 && w > 8) R(x + a + 2, y + i, 2, 1, lite);
    });
  }
  function ellipse(cx, cy, rx, ry, c) {
    for (let j = -ry; j <= ry; j++) { const w = Math.round(rx * Math.sqrt(1 - (j / (ry + 0.5)) ** 2)); R(cx - w, cy + j, w * 2, 1, c); }
  }

  // ───────── 주인공 두부: (x, y)는 발바닥 가운데 ─────────
  function tofu(x, y, o = {}) {
    const { sq = 1, face = 'idle', look = 0, run = null, air = false, sway = 0, legs = true, t = 0 } = o;
    const w = Math.round(42 * (1 + (1 - sq) * 0.75)), h = Math.max(6, Math.round(34 * sq));
    x = Math.round(x); y = Math.round(y);
    const lh = legs ? (sq < 0.5 ? 0 : 6) : 0;
    if (lh) [-1, 1].forEach(s => {
      let dx = 0, up = 0;
      if (run !== null) { const p = run * Math.PI * 2 + (s > 0 ? Math.PI : 0); dx = Math.round(Math.sin(p) * 5); up = Math.max(0, Math.round(Math.cos(p) * 3)); }
      if (air) { dx = s * 3; }
      R(x + s * 10 + dx - 4, y - lh - 2 - up, 8, lh + 2, INK); R(x + s * 10 + dx - 2, y - lh - 2 - up, 4, lh, '#f3dfb4');
      R(x + s * 10 + dx - 4, y - 3 - up, 9, 3, INK);
    });
    const bx = x - (w >> 1), by = y - lh - h;
    // 대파 새싹
    if (sq > 0.2) { const k = Math.round(sway);
      R(x - 2, by - 8, 5, 9, INK); R(x - 1, by - 8, 3, 8, '#e9f5cf');
      [[-1, 0], [1, 2]].forEach(([d, e]) => { for (let i = 0; i < 6; i++) { const yy = by - 8 - i - e + (i > 3 ? 1 : 0); R(x + d * (i * 1.4) + k * i / 5 - 2, yy - 1, 5, 4, INK); } 
        for (let i = 0; i < 6; i++) { const yy = by - 8 - i - e + (i > 3 ? 1 : 0); R(x + d * (i * 1.4) + k * i / 5 - 1, yy, 3, 2, d < 0 ? '#58b04a' : '#7dd05a'); } }); }
    R(bx + 1, by - 1, w - 2, h + 2, INK); R(bx - 1, by + 1, w + 2, h - 2, INK); R(bx, by, w, h, INK);
    R(bx + 1, by, w - 2, h, '#fff4d8'); R(bx, by + 1, w, h - 2, '#fff4d8');
    R(bx + 1, by, w - 2, Math.min(6, h >> 1), '#fffdf3');
    R(bx + w - 5, by + 6, 5, Math.max(0, h - 7), '#ecd3a0'); R(bx + 1, by + h - 3, w - 2, 3, '#ecd3a0');
    if (h > 20) { R(bx + 4, by + h - 7, 2, 2, '#ecd3a0'); R(bx + w - 10, by + 8, 2, 2, '#ecd3a0'); }
    // 얼굴
    const fx = x + Math.round(look * 5), fy = by + Math.round(h * 0.5);
    const eye = s => fx + s * 9;
    if (h < 16) { [-1, 1].forEach(s => { const e = x + s * 12; R(e - 3, fy - 1, 6, 2, INK); }); return; }
    if (face === 'happy') [-1, 1].forEach(s => { R(eye(s) - 3, fy - 1, 2, 3, INK); R(eye(s) - 1, fy - 3, 3, 2, INK); R(eye(s) + 2, fy - 1, 2, 3, INK); });
    else if (face === 'shock') [-1, 1].forEach(s => { R(eye(s) - 4, fy - 6, 8, 10, INK); R(eye(s) - 3, fy - 5, 6, 8, '#fff'); R(eye(s) - 1 + look, fy - 2, 3, 3, INK); });
    else if (face === 'dead') [-1, 1].forEach(s => { for (let i = -2; i <= 2; i++) { R(eye(s) + i, fy - 1 + i, 2, 1, INK); R(eye(s) - i, fy - 1 + i, 2, 1, INK); } });
    else if (face === 'flat' || (t % 2.3) > 2.18) [-1, 1].forEach(s => R(eye(s) - 3, fy - 1, 6, 2, INK));
    else [-1, 1].forEach(s => { R(eye(s) - 2, fy - 4, 5, 7, INK); R(eye(s) - 1, fy - 3, 2, 2, '#fff'); });
    [-1, 1].forEach(s => R(fx + s * 15 - 2, fy + 3, 4, 2, '#ffab9a'));
    if (face === 'happy') { R(fx - 3, fy + 3, 7, 2, INK); R(fx - 2, fy + 5, 5, 3, INK); R(fx - 1, fy + 5, 3, 2, '#ef5b5b'); }
    else if (face === 'shock') { R(fx - 3, fy + 5, 7, 6, INK); R(fx - 1, fy + 7, 3, 3, '#ef5b5b'); }
    else if (face === 'flat' || face === 'dead') R(fx - 3, fy + 5, 7, 2, INK);
    else { R(fx - 3, fy + 3, 2, 2, INK); R(fx - 1, fy + 5, 3, 1, INK); R(fx + 2, fy + 3, 2, 2, INK); }
  }

  // ───────── 고추 몬스터 ─────────
  const CH = []; for (let i = 0; i < 26; i++) { const u = i / 25; const w = Math.round(u < 0.2 ? mix(12, 19, u / 0.2) : mix(19, 3, ((u - 0.2) / 0.8) ** 1.5)); CH.push([Math.round(-w / 2 + (u ** 3) * 6), w]); }
  function chili(x, y, o = {}) {
    const { sq = 1, step = 0, seed = 0 } = o;
    const rows = sq === 1 ? CH : CH.filter((_, i) => Math.floor(i * sq) !== Math.floor((i - 1) * sq)).map(([a, w]) => [Math.round(a * 1.4), Math.round(w * 1.4)]);
    const y0 = Math.round(y - rows.length - 1); x = Math.round(x + Math.round(Math.sin(step) * 1.5));
    blob(rows, x, y0, '#e8383b', '#b3203a', '#ff9d85');
    R(x - 7, y0 - 3, 14, 5, INK); R(x - 6, y0 - 2, 12, 3, '#4f9e45'); R(x - 1, y0 - 8, 4, 6, INK); R(x, y0 - 7, 2, 5, '#7dd05a');
    if (sq < 1) return;
    [-1, 1].forEach(s => { R(x + s * 5 - 3, y0 + 7, 5, 5, '#fff'); R(x + s * 4 - 1, y0 + 8, 2, 3, INK); R(x + s * 6 - 3, y0 + 5 + (s ? 0 : 1), 5, 1, INK); R(x + s * 3 - 1, y0 + 6, 3, 2, INK); });
    R(x - 3, y0 + 15, 7, 2, INK); R(x - 2, y0 + 15, 2, 1, '#fff'); R(x + 1, y0 + 15, 2, 1, '#fff');
  }

  // ───────── 배경 ─────────
  function checker() {
    for (let y = 0; y < H; y += 15) for (let x = 0; x < W; x += 15) R(x, y, 15, 15, ((x + y) / 15) % 2 ? '#e3e1e6' : '#f6f5f7');
    R(0, GY, W, 2, INK);
  }
  const SKY = [[0, '#ffe9b5'], [45, '#d9efc9'], [95, '#aee4e2'], [170, '#86d3ee'], [380, '#5fb4e6'], [560, '#4a86d0'], [720, '#4458a8'], [880, '#33357c'], [1050, '#211f52'], [1230, '#15132f']];
  function sky(cam) {
    for (let y = 0; y < H; y += 2) {
      const alt = GY - y + cam; let k = 0; while (k < SKY.length - 1 && SKY[k + 1][0] <= alt) k++;
      R(0, y, W, 2, SKY[k][1]);
      if (k < SKY.length - 1 && SKY[k + 1][0] - alt < 9) for (let x = (y / 2 % 2) * 3; x < W; x += 6) R(x, y, 3, 2, SKY[k + 1][1]); // 디더링
    }
  }
  function cloud(x, y, s) { [[-16, 0, 34, 8], [-9, -6, 18, 8], [2, -3, 10, 6]].forEach(([a, b, w, h]) => R(x + a * s, y + b * s, w * s, h * s, '#ffffff')); R(x - 16 * s, y + 6 * s, 34 * s, 2 * s, '#d5ecf5'); }
  const wrap = (x, m) => ((x % m) + m) % m;
  function world(scroll, cam, t) {
    sky(cam);
    if (cam > 350) for (let i = 0; i < 90; i++) { const alt = 850 + rnd(i) * 1100, y = GY - alt + cam; if (y > -4 && y < H) { const b = Math.sin(t * 5 + i) > 0.6 ? 2 : 1; R(rnd(i + 200) * W, y, b, b, i % 5 ? '#fff' : '#ffe08a'); } }
    if (cam > 500) { // 달과 달토끼
      const mx = 206, my = GY - 1438 + cam; ellipse(mx, my, 40, 40, '#fbe7a1'); ellipse(mx + 12, my + 10, 9, 7, '#e9cf7c'); ellipse(mx - 15, my + 18, 6, 5, '#e9cf7c'); ellipse(mx + 18, my - 14, 5, 4, '#e9cf7c');
      const rx = mx - 12, ry = my - 37; R(rx - 6, ry - 12, 12, 13, '#fff'); R(rx - 5, ry - 22, 3, 11, '#fff'); R(rx + 2, ry - 22, 3, 11, '#fff'); R(rx - 4, ry - 20, 1, 8, '#ffab9a'); R(rx + 3, ry - 20, 1, 8, '#ffab9a');
      R(rx - 5, ry - 8, 2, 3, INK); R(rx + 1, ry - 8, 2, 3, INK); R(rx - 2, ry - 4, 2, 1, INK);
    }
    [[40, 200, 1], [190, 245, 1], [120, 420, 2], [220, 560, 1], [30, 640, 2]].forEach(([x, a, s]) => { const y = GY - a + cam; if (y > -30 && y < H + 30) cloud(wrap(x - scroll * 0.12 + t * 3 + 60, W + 120) - 60, y, s); });
    if (cam < 480) {
      const sun = GY - 92 + cam; ellipse(222, sun, 17, 17, '#fff6cf'); ellipse(222, sun, 13, 13, '#ffd45e');
      for (let x = 0; x < W; x += 3) { const a = x + scroll * 0.2; R(x, GY + cam - 46 - Math.round((Math.sin(a * 0.021) * 15 + Math.sin(a * 0.047 + 2) * 7) / 2) * 2, 3, 80, '#93d3a0'); }
      for (let x = 0; x < W; x += 3) { const a = x + scroll * 0.45; R(x, GY + cam - 20 - Math.round((Math.sin(a * 0.03 + 1) * 9 + Math.sin(a * 0.071) * 4) / 2) * 2, 3, 60, '#5fb67a'); }
      for (let i = 0; i < 5; i++) { const x = wrap(i * 84 + 20 - scroll * 0.75, 420) - 50, y = GY + cam; R(x - 2, y - 18, 5, 18, '#8a5a3c'); ellipse(x, y - 28, 13, 12, '#2f8a5b'); ellipse(x - 3, y - 31, 7, 6, '#45a86a'); }
      const y = GY + cam;
      R(0, y, W, H, '#b5754a'); R(0, y, W, 9, '#67c24f'); R(0, y, W, 3, '#96e06a'); R(0, y + 9, W, 2, '#7c4a35');
      for (let i = 0; i < 46; i++) { const x = wrap(i * 8 - scroll, 368) - 20; R(x, y + 9, 4, 3 + (i * 7 % 3) * 2, '#67c24f'); const d = wrap(rnd(i) * 368 - scroll, 368) - 20; R(d, y + 20 + rnd(i + 50) * 105, 5, 3, i % 2 ? '#9a5d3c' : '#cf9263'); }
      for (let i = 0; i < 9; i++) { const x = wrap(i * 47 + 12 - scroll, 423) - 30; if (i % 3) { R(x, y - 6, 1, 6, '#3f9a45'); R(x - 2, y - 9, 5, 3, i % 2 ? '#ff7b8d' : '#fff'); R(x - 1, y - 10, 3, 5, i % 2 ? '#ff7b8d' : '#fff'); R(x, y - 8, 1, 1, '#ffd45e'); } }
    }
  }
  function dust(x, y, u, n, spread, c = '#fff') { if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const d = (i / (n - 1) - 0.5) * 2, s = Math.round((1 - u) * 9); R(x + d * spread * outCubic(u) - s / 2, y - rnd(i) * 16 * outCubic(u) - s, s, s, c); } }
  function coin(x, y, t) { const w = [10, 7, 3, 7][Math.floor(t * 9) % 4]; R(x - w / 2 - 1, y - 6, w + 2, 12, INK); R(x - w / 2, y - 7, w, 14, INK); R(x - w / 2, y - 6, w, 12, '#ffcf3f'); if (w > 5) R(x - 1, y - 3, 2, 6, '#fff1a8'); }

  // ───────── 뚝배기 ─────────
  function potBack(x, y, t) {
    for (let i = 0; i < 9; i++) { const h = 7 + Math.round(4 * Math.sin(t * 17 + i * 2)); R(x - 32 + i * 7, y - h, 6, h, '#ff8a3c'); R(x - 31 + i * 7, y - h / 2, 4, h / 2, '#ffe066'); }
    ellipse(x, y - 52, 51, 13, INK); ellipse(x, y - 52, 49, 11, '#6e4a3f'); ellipse(x, y - 51, 43, 8, '#e2592f'); ellipse(x - 5, y - 52, 30, 4, '#f07b3f');
    [[-30, -51, '#7dd05a'], [27, -53, '#7dd05a'], [-14, -47, '#58b04a'], [33, -49, '#fff4d8'], [-37, -48, '#fff4d8']].forEach(([a, b, c], i) => R(x + a, y + b + Math.round(Math.sin(t * 6 + i)), 6, 3, c));
    for (let i = 0; i < 6; i++) { const u = (t * 1.6 + rnd(i)) % 1, r = Math.round(u * 3); R(x - 34 + rnd(i + Math.floor(t * 1.6 + rnd(i)) * 7) * 66, y - 52 - r, r + 1, r + 1, '#ffc08a'); }
  }
  function potFront(x, y) {
    for (let i = 0; i < 42; i++) {
      const w = Math.round(49 * Math.sqrt(1 - (i / 60) ** 2)), top = i < 11 ? Math.round(49 * Math.sqrt(1 - (i / 11.5) ** 2)) : 0, yy = y - 50 + i;
      const seg = (a, b, c) => R(x + a, yy, b - a, 1, c);
      if (top) { seg(-w - 1, -top, '#53342f'); seg(top, w + 1, '#3f2627'); } else { seg(-w, w * 0.45, '#53342f'); seg(w * 0.45, w, '#3f2627'); if (i > 14 && i < 22) seg(-w + 5, -w + 10, '#8a6152'); }
      R(x - w - 2, yy, 2, 1, INK); R(x + w, yy, 2, 1, INK);
    }
    R(x - 36, y - 8, 72, 2, INK); R(x - 60, y - 42, 11, 9, INK); R(x + 49, y - 42, 11, 9, INK); R(x - 58, y - 40, 9, 5, '#53342f'); R(x + 49, y - 40, 9, 5, '#3f2627');
  }
  function steam(x, y, t) { for (let i = 0; i < 5; i++) { const u = (t * 0.55 + i / 5) % 1; g.globalAlpha = Math.min(1, (1 - u) * 1.2) * 0.75; for (let k = 0; k < 7; k++) R(x - 36 + i * 18 + Math.sin(u * 7 + k * 0.6 + i) * 5, y - 66 - u * 75 - k * 3, 5, 3, '#fff'); } g.globalAlpha = 1; }

  // ───────── 장면 상태 ─────────
  function jumpH(t) { if (t < EV.launch) return 0; if (t < EV.apex) return 1420 * outCubic(prog(t, EV.launch, EV.apex)); if (t < EV.fall) return 1420 + Math.sin((t - EV.apex) * 7) * 6; if (t < EV.slam) return 1420 * (1 - prog(t, EV.fall, EV.slam) ** 2); return 0; }
  const V = 135;
  const scrollAt = t => { const a = EV.game, b = 26.35, c = 26.95; if (t < b) return V * (t - a); const u = clamp(t, b, c) - b; return V * (b - a) + V * (u - u * u / (2 * (c - b))); };
  const HX = 84, POTX = 178;
  const screenAt = (T, t) => HX + scrollAt(T) - scrollAt(t);
  function runH(t) { const J = EV.jumps, seg = [[J[0], 0, 0, 62], [J[1], 0, 0, 72], [J[2], 0, 24, 46], [J[3], 24, 0, 48]]; for (const [[a, b], h0, h1, p] of seg) if (t >= a && t < b) { const u = (t - a) / (b - a); return mix(h0, h1, u) + 4 * p * u * (1 - u); } return 0; }
  const FOES = [21.3, 22.47, 22.63, 23.75];
  const COINS = []; [20.55, 20.7].forEach(T => COINS.push([T, 22])); [21.12, 21.3, 21.48, 22.35, 22.55, 22.75, 23.9, 24.05, 24.2].forEach(T => COINS.push([T, runH(T) + 22])); [24.6, 24.75, 24.9, 25.2, 25.35, 25.5].forEach(T => COINS.push([T, 22]));
  // 쏟아지는 고추 더미
  const PILE = []; { const cnt = Array(14).fill(0); for (let i = 0; i < 127; i++) { let c = Math.floor(rnd(i * 3) * 14); while (cnt[c] > Math.min(...cnt)) c = (c + 5) % 14; PILE.push({ x: 6 + c * 20 + (cnt[c] % 2) * 7, h: cnt[c]++ * 10, t0: EV.rain + (i / 127) ** 0.75 * 1.0, i }); } }

  function paintLow(t) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (t < EV.paint + 0.7) checker();
    if (t < 6) { // 1·2장: 빈 화면 → 예쁜 세계
      if (t >= EV.paint) { const r = outCubic(prog(t, EV.paint, EV.paint + 0.7)) * 420; g.save(); g.beginPath();
        if (t < EV.paint + 0.7) { for (let y = 0; y < H; y += 6) { const d = r * r - (y - GY + 20) ** 2; if (d > 0) { const w = Math.round(Math.sqrt(d) / 6) * 6; g.rect(135 - w, y, w * 2, 6); } } g.clip(); } world(0, 0, t); g.restore(); }
      if (t > 1.2) {
        const d = prog(t, 1.25, EV.land), y = GY - 330 * (1 - d * d), k = t - EV.land;
        let sq = k > 0 && k < 0.6 ? 1 - 0.5 * Math.exp(-k * 7) * Math.cos(k * 20) : d < 1 ? 1.15 : 1, h = 0, face = 'idle', look = 0;
        if (t > 2.05 && t < 2.4) look = -1; else if (t > 2.4 && t < 2.8) look = 1; else if (t > 2.8 && t < 4) face = 'flat';
        if (t > 4.15) { face = 'happy'; const u = ((t - 4.3) / 0.45) % 1; if (t > 4.3 && t < 5.65) { h = 100 * u * (1 - u); sq = u < 0.12 ? 0.85 : 1; } }
        dust(135, GY, prog(k, 0, 0.4), 8, 46, '#bdb8c4');
        tofu(135, y - h, { sq, face, look, t, air: d < 1 || h > 4, sway: d < 1 ? 0 : Math.sin(t * 5) * 2 });
      }
    } else if (t < 11) { // 3장: 우주 점프
      const h = jumpH(t), cam = Math.max(0, h - 60); world(0, cam, t);
      const up = t > EV.launch && t < EV.apex, down = t > EV.fall && t < EV.slam;
      if (up && t < 8.2 || down) for (let i = 0; i < 16; i++) R(rnd(i + Math.floor(t * 30)) * W, rnd(i * 5 + Math.floor(t * 30)) * H, 1, 40, '#ffffff');
      let sq = 1, face = 'happy', look = 0;
      if (t > 7 && t < EV.launch) { sq = 1 - 0.42 * prog(t, 7, 7.3); face = 'idle'; } else if (up) { sq = mix(1.4, 1, prog(t, EV.launch, 8.1)); face = t < 7.75 ? 'happy' : 'shock'; } else if (t >= EV.apex && t < EV.fall) { face = 'shock'; look = 1; } else if (down) { sq = 1.25; face = 'shock'; }
      else if (t >= EV.slam) { const k = t - EV.slam; sq = k < 0.75 ? 0.22 : 1 - 0.78 * Math.exp(-(k - 0.75) * 10) * Math.cos((k - 0.75) * 24); face = 'dead'; }
      if (t > EV.slam) { ellipse(135, GY + 1, 44, 5, '#7c4a35'); }
      dust(135, GY + cam, prog(t, EV.launch, EV.launch + 0.45), 9, 60); dust(135, GY, prog(t, EV.slam, EV.slam + 0.6), 15, 120, '#f0d7b5');
      tofu(135, GY - h + cam + (t > EV.slam ? 2 : 0), { sq, face, look, t, air: h > 3, sway: up ? 0 : Math.sin(t * 9) * 2 });
    } else if (t < EV.flip) { // 4·5장: 고추 128마리 → 정리
      world(0, 0, t);
      const climb = outBack(prog(t, 13.95, 14.25)), fixed = t > EV.fix;
      const h = fixed ? 106 * (1 - prog(t, EV.fix, EV.fix + 0.3) ** 2) : 106 * climb;
      const k = t - EV.fix - 0.3;
      const face = t < 12.1 ? 'idle' : t < 12.75 ? 'flat' : fixed ? (k > 0 ? 'happy' : 'shock') : t > 14.25 ? 'dead' : 'shock';
      tofu(135, GY - h, { face, t, look: t < 12.1 ? 0 : t < 12.7 ? 1 : 0, sq: k > 0 && k < 0.5 ? 1 - 0.3 * Math.exp(-k * 8) * Math.cos(k * 22) : 1, sway: Math.sin(t * 8) * 2, air: h > 4 });
      if (t > EV.chili1) {
        const u = prog(t, EV.chili1, EV.chili1 + 0.3);
        if (!fixed) chili(212, GY - 60 * (1 - outBack(u)), { step: t * 14 });
        PILE.forEach(p => { const u = prog(t, p.t0, p.t0 + 0.38); if (u <= 0) return; const y = GY - p.h - (1 - u * u) * 400;
          if (!fixed) chili(p.x, y, { step: t * 13 + p.i }); });
        const v = prog(t, EV.fix, EV.fix + 0.35); if (v > 0 && v < 1) PILE.forEach(p => { const s = Math.round(12 * (1 - v)); R(p.x - s / 2, GY - p.h - 14 - s / 2 - v * 24, s, s, p.i % 3 ? '#fff' : '#ff9d85'); });
      }
    } else if (t < EV.game) { // 5장 후반: 위아래 뒤집힘
      world(0, 0, t);
      const k = t - EV.flip - 0.35, fall = k > 0 ? 330 * k * k + 40 * k : 0;
      const yy = GY - (fall < 390 ? fall : wrap(fall - 390, 420) - 30);
      if (fall > 60) for (let i = 0; i < 10; i++) R(rnd(i + Math.floor(t * 20)) * W, rnd(i * 3 + Math.floor(t * 20)) * GY, 1, 26, '#fff');
      tofu(135, yy, { face: 'shock', t, sq: k > 0 ? 1.12 : 1, air: k > 0, look: k > 0 ? 0 : Math.sign(Math.sin(t * 25)) });
      tg.clearRect(0, 0, W, H); tg.drawImage(low, 0, 0); g.save(); g.translate(0, H); g.scale(1, -1); g.drawImage(tmp, 0, 0); g.restore();
      if (t < EV.flip + 0.28 || t > EV.game - 0.2) { tg.drawImage(low, 0, 0); for (let i = 0; i < 14; i++) { const n = i + Math.floor(t * 24) * 17, y = Math.floor(rnd(n) * H), h = 6 + Math.floor(rnd(n + 1) * 26), dx = Math.round((rnd(n + 2) - 0.5) * 90); g.drawImage(tmp, 0, y, W, h, dx, y, W, h); if (i % 4 === 0) R(rnd(n + 3) * W, y, 60, 4, ['#ff2e63', '#08d9d6', '#ffe066'][n % 3]); } }
    } else { // 6·7장: 진짜 게임 + 엔딩
      const sc = scrollAt(t); world(sc, 0, t);
      const px = POTX + scrollAt(27) - sc;
      if (t > EV.pot && px < W + 70) { potBack(px, GY, t); }
      COINS.forEach(([T, h]) => { const x = screenAt(T, t); if (x < W + 10 && t < T) coin(x, GY - h - 6, t + T); else if (t >= T && t < T + 0.25) { const u = (t - T) / 0.25; [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([a, b]) => R(HX + a * 16 * u - 1, GY - h - 6 + b * 16 * u - 1, 3, 3, '#fff1a8')); } });
      FOES.forEach((T, i) => { const x = screenAt(T, t); if (x < -30 || x > W + 30) return; const st = i === 3 && t > EV.stomp; if (st && t > EV.stomp + 0.4) return; chili(x, GY, { sq: st ? 0.35 : 1, step: t * 13 + i }); });
      if (t < EV.plop) {
        let x = HX, h = runH(t), face = 'happy', sq = 1;
        if (t < 20.5) { x = mix(-40, HX, outCubic(prog(t, 20.05, 20.5))); }
        if (t > EV.dive) { const u = prog(t, EV.dive, EV.plop); x = mix(HX, POTX, u); h = 46 * u + 4 * 88 * u * (1 - u); face = u > 0.5 ? 'shock' : 'happy'; }
        dust(HX - 10, GY, prog(t, 21.6, 21.85), 5, 26); dust(HX - 10, GY, prog(t, 22.9, 23.15), 5, 26); dust(HX, GY - 6, prog(t, EV.stomp, EV.stomp + 0.3), 8, 40, '#ff9d85');
        const airborne = h > 1; if (!airborne) h = 0;
        tofu(x, GY - h, { face, sq: airborne ? 1.06 : 1, run: airborne ? null : t * 3.2, air: airborne, sway: -4, t });
      } else {
        const k = t - EV.plop, bob = Math.sin(k * 3.4) * 2, sink = 24 * Math.exp(-k * 5) * Math.cos(k * 11);
        tofu(POTX, GY - 41 + bob + sink, { legs: false, t, face: k < 0.75 ? 'shock' : 'happy', sway: Math.sin(t * 3) * 2 });
      }
      if (t > EV.pot && px < W + 70) { potFront(px, GY); steam(px, GY, t); }
      const s = prog(t, EV.plop, EV.plop + 0.6); if (s > 0 && s < 1) for (let i = 0; i < 26; i++) { const a = (i / 25 - 0.5) * 2; R(POTX + a * 85 * s * (0.5 + rnd(i)), GY - 54 - (0.35 + rnd(i + 40)) * 260 * s * (1 - s) + 50 * s * s, 3 + i % 4, 3 + i % 4, i % 4 ? '#e2592f' : '#7dd05a'); }
    }
  }

  // ───────── 고해상도 글자 층 ─────────
  let c;
  const F = (px) => `${px}px ${px % 60 === 0 ? 'G14' : 'G11B'}`;
  function text(s, x, y, px, fill, o = {}) {
    c.font = F(px); c.textAlign = o.align || 'left'; c.textBaseline = 'alphabetic';
    if (o.stroke) { c.fillStyle = INK; const k = o.stroke; for (let a = -k; a <= k; a += 4) for (let b = -k; b <= k + (o.drop || 0); b += 4) if (Math.abs(a) === k || b === -k || b >= k) c.fillText(s, x + a, y + b); }
    c.fillStyle = fill; c.fillText(s, x, y);
  }
  function bubble(x, y, w, h, fill, tail) {
    const p = 8, B = (a, b, e, f, col) => { c.fillStyle = col; c.fillRect(Math.round(a / 4) * 4, Math.round(b / 4) * 4, Math.round(e / 4) * 4, Math.round(f / 4) * 4); };
    B(x + p, y - p, w - 2 * p, h + 2 * p, INK); B(x - p, y + p, w + 2 * p, h - 2 * p, INK); B(x, y, w, h, INK);
    const tx = tail > 0 ? x + w - 60 : x + 36; B(tx - 8, y + h, 40, 24, INK);
    B(x + p, y, w - 2 * p, h, fill); B(x, y + p, w, h - 2 * p, fill); B(tx, y + h - 8, 24, 24, fill);
  }
  function chat(t) {
    let m = CHAT[0]; for (const q of CHAT) if (t >= q.from) m = q;
    const n = Math.floor(prog(t, m.type, m.send - 0.2) * m.user.length + 0.001), s = m.user.slice(0, n), sent = t >= m.send;
    c.font = F(96); const w = Math.max(150, c.measureText(s).width + 80 + (sent ? 0 : 30)), pop = sent ? Math.round(12 * Math.exp(-(t - m.send) * 12)) : 0;
    const x = 1080 - 72 - w, y = 190 - pop;
    bubble(x, y, w, 144, sent ? '#ffd84a' : '#ffffff', 1); text(s, x + 40, y + 107, 96, INK);
    if (!sent && Math.floor(t * 5) % 2 === 0) { c.fillStyle = INK; c.fillRect(x + w - 44, y + 32, 12, 84); }
    if (sent) {
      let a = null, a0 = 0; for (const [T, q] of m.ai) if (t >= T) { a = q; a0 = T; }
      const yy = 384 - (a ? Math.round(10 * Math.exp(-(t - a0) * 12)) : 0);
      c.fillStyle = INK; c.fillRect(64, yy + 4, 96, 88); c.fillStyle = '#55c7b0'; c.fillRect(72, yy + 12, 80, 72); c.fillStyle = INK; c.fillRect(104, yy - 16, 16, 20); c.fillRect(88, yy + 32, 12, 20); c.fillRect(124, yy + 32, 12, 20); c.fillRect(96, yy + 64, 32, 8);
      c.font = F(60); const ww = a ? c.measureText(a).width + 64 : 150; bubble(196, yy, ww, 96, '#ffffff', -1);
      if (a) text(a, 228, yy + 70, 60, INK); else for (let i = 0; i < 3; i++) { c.fillStyle = INK; c.fillRect(228 + i * 34, yy + 44 - (Math.floor(t * 12) % 3 === i ? 12 : 0), 16, 16); }
    }
  }
  const O = { align: 'center', stroke: 12, drop: 12 };
  function overlay(t) {
    if (t < 3.0) { const y = 700; text('코딩 0줄로', 540, y, 144, '#ffffff', O); text('게임 만들기', 540, y + 176, 144, '#ffd84a', O); }
    if (t > EV.launch && t < EV.slam) text(`${Math.round(jumpH(t) * 7.04).toLocaleString('en-US').replace(/^10,.*/, '9,999')}m`, 540, 720, 144, '#ffffff', O);
    if (t > EV.rain && t < EV.fix) { const n = 1 + PILE.filter(p => t > p.t0 + 0.3).length; text(`고추 x${n}`, 540, 740, 144, n > 100 ? '#ff6b5e' : '#ffffff', O); }
    if (t > EV.game && t < 21.0) { const u = outBack(prog(t, EV.game, EV.game + 0.25)); text('두부런', 540, 780 - (1 - u) * 200, 192, '#ffd84a', O); }
    if (t > 21.0 && t < 26.8) { const n = COINS.filter(([T]) => t > T).length * 100 + (t > EV.stomp ? 500 : 0); text(String(n).padStart(5, '0'), 540, 660, 96, '#ffffff', O); if (t > EV.stomp && t < EV.stomp + 0.6) text('+500', 540, 980 - (t - EV.stomp) * 160, 96, '#ffd84a', O); }
    if (t > 28.3) { const u = outBack(prog(t, 28.3, 28.6)); text('맛있게 완성!', 540, 690 - (1 - u) * 160, 144, '#ffd84a', O); }
  }

  function drawFrame(ctx, t) {
    c = ctx; t = clamp(t, 0, DUR - 0.001); paintLow(t);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
    let sx = 0, sy = 0; [[EV.land, 4], [EV.slam, 16], [EV.stomp, 5], [EV.plop, 8], [EV.flip, 10]].forEach(([T, p]) => { const k = t - T; if (k >= 0 && k < 0.5) { sx += Math.round(Math.sin(k * 90) * p * (1 - k * 2) / 2); sy += Math.round(Math.cos(k * 75) * p * (1 - k * 2)); } });
    if (t > EV.rain && t < 14) sy += Math.round(Math.sin(t * 80) * 1.4);
    ctx.fillStyle = INK; ctx.fillRect(0, 0, 1080, 1920);
    // 흔들릴 때 가장자리가 비지 않도록 먼저 한 번 꽉 채운다
    ctx.drawImage(low, 0, 0, W * S, H * S);
    if (t > 28.3) { const z = 1.6, w = W / z, h = H / z; ctx.drawImage(low, clamp(POTX - w / 2, 0, W - w), GY - h * 0.72, w, h, 0, 0, 1080, 1920); }
    else if (sx || sy) ctx.drawImage(low, sx * S, sy * S, W * S, H * S);
    const f = [[EV.slam, 0.12], [EV.game, 0.3]].reduce((m, [T, d]) => t >= T && t < T + d ? 1 - (t - T) / d : m, 0);
    if (f) { ctx.globalAlpha = f; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.globalAlpha = 1; }
    overlay(t); chat(t);
  }
  root.Tofu = { drawFrame, CHAT, EV, COINS, PILE, DUR, WIDTH: 1080, HEIGHT: 1920 };
})(window);
