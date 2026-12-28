// 칩튠 배경음과 효과음을 코드로 합성합니다. TofuAudio.synth(Tofu) → { rate, data: Float32Array(모노) }
(function (root) {
  function synth({ CHAT, EV, COINS, PILE, DUR }) {
    const rate = 44100, data = new Float32Array(rate * DUR);
    let seed = 7; const noise = () => { seed = (seed * 16807) % 2147483647; return seed / 1073741823.5 - 1; };
    const hz = m => 440 * 2 ** ((m - 69) / 12);
    const WAVE = { sq: p => (p % 1 < 0.5 ? 1 : -1), pulse: p => (p % 1 < 0.25 ? 1 : -1), tri: p => 4 * Math.abs((p % 1) - 0.5) - 1, sin: p => Math.sin(p * 2 * Math.PI) };
    // 음 하나: f0→f1로 미끄러지는 파형
    function tone(t, d, f0, vol, wave = 'sq', f1 = f0, atk = 0.004, curve = 1) {
      const n = Math.floor(d * rate), s = Math.floor(t * rate); let ph = 0;
      for (let i = 0; i < n; i++) { const u = i / n; ph += (f0 * (f1 / f0) ** u) / rate; const j = s + i; if (j >= 0 && j < data.length) data[j] += WAVE[wave](ph) * vol * Math.min(1, i / (atk * rate)) * (1 - u) ** curve; }
    }
    function hiss(t, d, vol, cut = 1, curve = 2) { const n = Math.floor(d * rate), s = Math.floor(t * rate); let y = 0; for (let i = 0; i < n; i++) { y += (noise() - y) * cut; const j = s + i; if (j < data.length) data[j] += y * vol * (1 - i / n) ** curve; } }
    const kick = (t, v = 0.4) => tone(t, 0.16, 150, v, 'sin', 42, 0.002, 1.5);
    const snare = (t, v = 0.13) => { hiss(t, 0.12, v, 0.8); tone(t, 0.07, 210, v * 0.8, 'tri', 140); };
    const hat = (t, v = 0.045) => hiss(t, 0.035, v);

    // ── 배경음: 150BPM, 8분음표 = 0.2초 ──
    const Q = 0.2, ROOT = [48, 43, 45, 41];
    const MEL = [76, 0, 79, 76, 84, 0, 79, 0, 74, 0, 79, 74, 83, 0, 79, 0, 72, 0, 76, 72, 81, 0, 76, 0, 77, 79, 81, 0, 84, 83, 79, 0];
    const ARP = [[60, 64, 67, 72], [59, 62, 67, 71], [60, 64, 69, 72], [60, 65, 69, 72]];
    function music(from, to, { mel = 0, bass = 0, arp = 0, drum = 0, shift = 0, detune = 0, back = false }) {
      const N = Math.round((to - from) / Q);
      for (let i = 0; i < N; i++) {
        const t = from + i * Q, k = back ? 31 - (i % 32) : i % 32, bar = Math.floor(k / 8), b = i % 8, f = m => hz(m + shift + (detune ? Math.sin(i * 1.3) * detune : 0));
        if (mel && MEL[k]) tone(t, 0.26, f(MEL[k]), mel, 'pulse');
        if (bass && b % 2 === 0) tone(t, 0.3, f(ROOT[bar] - (b === 6 ? 5 : 0)), bass, 'tri', undefined, 0.004, 0.6);
        if (arp) for (let j = 0; j < 2; j++) tone(t + j * Q / 2, 0.1, f(ARP[bar][(i * 2 + j) % 4]), arp, 'sq');
        if (drum) { if (b % 4 === 0) kick(t, drum); if (b % 4 === 2) snare(t, drum * 0.36); hat(t, drum * 0.11); }
      }
    }
    music(4.3, 7.1, { mel: 0.085, bass: 0.17, arp: 0.018 });
    for (let i = 0; i < 9; i++) tone(12.0 + i * 0.4, 0.34, hz(i % 2 ? 41 : 40), 0.2, 'tri');
    for (let i = 0; i < 16; i++) { hat(12.6 + i * 0.2, 0.06); if (i % 2 === 0) kick(12.6 + i * 0.2, 0.25); }
    music(17.0, 19.6, { mel: 0.075, bass: 0.15, shift: -4, detune: 0.7, back: true });
    music(EV.game, 26.8, { mel: 0.1, bass: 0.2, arp: 0.024, drum: 0.42 });

    // ── 효과음 ──
    for (const m of CHAT) {
      const n = m.user.length; for (let i = 0; i < n; i++) if (m.user[i] !== ' ') { const t = m.type + (i + 1) / n * (m.send - 0.2 - m.type); hiss(t, 0.025, 0.16); tone(t, 0.03, 900 + (i % 3) * 90, 0.05); }
      tone(m.send, 0.08, 660, 0.1); tone(m.send + 0.07, 0.14, 990, 0.1);
      for (const [t] of m.ai) { tone(t, 0.07, 1175, 0.07, 'tri'); tone(t + 0.06, 0.12, 1568, 0.08, 'tri'); }
    }
    tone(1.25, 0.35, 1100, 0.08, 'tri', 300); kick(EV.land, 0.5); hiss(EV.land, 0.1, 0.12, 0.3);
    tone(2.05, 0.06, 520, 0.06); tone(2.4, 0.06, 600, 0.06);
    [60, 64, 67, 72, 76, 79, 84, 88, 91].forEach((m, i) => tone(EV.paint + i * 0.05, 0.35, hz(m), 0.07, 'tri'));
    for (let i = 0; i < 3; i++) tone(4.3 + i * 0.45, 0.12, 380, 0.05, 'sq', 700);
    tone(7.0, 0.38, 130, 0.12, 'sq', 190, 0.02, 0.3); tone(EV.launch, 1.0, 220, 0.14, 'sq', 2400); hiss(EV.launch, 0.7, 0.3, 0.35); kick(EV.launch, 0.5);
    [72, 79, 83].forEach((m, i) => tone(EV.apex - 0.15 + i * 0.06, 0.85, hz(m), 0.06, 'sin', undefined, 0.1)); tone(8.75, 0.09, 700, 0.07); tone(8.87, 0.12, 940, 0.07);
    tone(EV.fall, 0.6, 1900, 0.12, 'tri', 180, 0.01, 0.2); kick(EV.slam, 0.95); hiss(EV.slam, 0.55, 0.7, 0.14); tone(EV.slam, 0.4, 90, 0.35, 'tri', 35);
    tone(10.45, 0.22, 240, 0.11, 'sq', 760);
    tone(EV.chili1, 0.12, 200, 0.12, 'sq', 420); tone(EV.chili1 + 0.12, 0.12, 180, 0.1, 'sq', 130);
    PILE.forEach((p, i) => { if (i % 2 === 0) tone(p.t0 + 0.36, 0.06, 180 + (i * 37 % 260), 0.07, 'sq', 110); if (i % 8 === 0) hiss(p.t0 + 0.36, 0.09, 0.2, 0.25); });
    tone(13.95, 0.2, 300, 0.11, 'sq', 800); tone(14.6, 0.3, 300, 0.08, 'tri', 170);
    hiss(EV.fix, 0.3, 0.25, 0.9); for (let i = 0; i < 9; i++) tone(EV.fix + i * 0.03, 0.08, 500 + i * 150, 0.07); kick(EV.fix + 0.3, 0.45);
    for (let i = 0; i < 16; i++) { tone(EV.flip + i * 0.02, 0.025, 100 + Math.abs(noise()) * 1800, 0.13); tone(EV.game - 0.24 + i * 0.015, 0.02, 100 + Math.abs(noise()) * 1800, 0.09); }
    tone(EV.flip + 0.35, 1.7, 1300, 0.07, 'tri', 160, 0.02, 0.3);
    hiss(EV.game, 0.5, 0.2, 0.9); [72, 76, 79, 84].forEach(m => tone(EV.game, 0.5, hz(m), 0.055));
    EV.jumps.forEach(([a]) => tone(a, 0.16, 330, 0.09, 'sq', 820));
    COINS.forEach(([t]) => { tone(t, 0.06, 988, 0.065); tone(t + 0.06, 0.2, 1319, 0.065); });
    tone(EV.stomp, 0.14, 480, 0.16, 'sq', 90); hiss(EV.stomp, 0.1, 0.25, 0.4);
    tone(EV.pot, 0.3, 200, 0.07, 'tri', 420); tone(EV.dive, 0.7, 380, 0.13, 'sq', 1500);
    tone(EV.plop, 0.22, 700, 0.3, 'sin', 110); hiss(EV.plop, 0.6, 0.6, 0.22);
    for (let i = 0; i < 24; i++) { const t = 26.3 + i * 0.145; tone(t, 0.07, 170 + (i * 53 % 160), 0.07, 'sin', 420); }
    [[72, 0], [72, .13], [72, .26], [76, .4], [79, .6], [84, .8]].forEach(([m, d]) => { tone(28.3 + d, d > .7 ? 0.8 : 0.18, hz(m), 0.1, 'pulse'); tone(28.3 + d, d > .7 ? 0.8 : 0.18, hz(m - 5), 0.05, 'sq'); }); kick(28.3, 0.5); kick(29.1, 0.5); tone(29.1, 0.8, hz(48), 0.25, 'tri');

    let peak = 0; for (let i = 0; i < data.length; i++) { data[i] = Math.tanh(data[i] * 1.7); peak = Math.max(peak, Math.abs(data[i])); }
    const fade = rate * 0.03; for (let i = 0; i < data.length; i++) data[i] *= (0.9 / peak) * Math.min(1, i / 200, (data.length - i) / fade);
    return { rate, data };
  }
  root.TofuAudio = { synth };
})(window);
