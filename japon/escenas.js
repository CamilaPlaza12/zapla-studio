// Dibujos de la app. Todo es SVG generado acá, sin imágenes externas.
const Escenas = (() => {
  const azar = semilla => () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  // Copa de cerezo: círculos en tres tonos, la luz viene de arriba a la izquierda.
  function copa(x, y, r, s = 7) {
    const a = azar(s);
    const pts = Array.from({ length: 11 }, (_, i) => {
      const g = (i / 11) * 6.283 + a() * 0.3, d = 0.8 + a() * 0.28;
      return [x + Math.cos(g) * r * 0.78 * d, y + Math.sin(g) * r * 0.46 * d, r * (0.27 + a() * 0.12)];
    });
    const bola = (px, py, pr, col) => `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${pr.toFixed(1)}" fill="${col}"/>`;
    const masa = (dx, dy, k, col) => `<ellipse cx="${x + dx}" cy="${y + dy}" rx="${r * 0.84 * k}" ry="${r * 0.55 * k}" fill="${col}"/>` + pts.map(p => bola(x + dx + (p[0] - x) * k, y + dy + (p[1] - y) * k, p[2] * k, col)).join('');
    const brillo = [[-0.42, -0.28, 0.23], [-0.12, -0.4, 0.2], [-0.62, -0.02, 0.15], [0.2, -0.16, 0.13], [0.42, -0.3, 0.1], [-0.2, 0.1, 0.1], [0.12, 0.2, 0.07]];
    return masa(r * 0.05, r * 0.1, 1, '#ee7d9d') + masa(-r * 0.03, -r * 0.03, 0.93, '#ffb0c4') + brillo.map(b => bola(x + b[0] * r, y + b[1] * r, b[2] * r, '#ffd3de')).join('');
  }
  const cerezo = (x, y, h, s) => `<path d="M${x - h * 0.05} ${y}C${x - h * 0.02} ${y - h * 0.3} ${x - h * 0.06} ${y - h * 0.4} ${x - h * 0.2} ${y - h * 0.62}M${x} ${y - h * 0.3}C${x + h * 0.05} ${y - h * 0.45} ${x + h * 0.14} ${y - h * 0.5} ${x + h * 0.2} ${y - h * 0.66}" fill="none" stroke="#4b2444" stroke-width="${h * 0.075}" stroke-linecap="round"/>${copa(x, y - h * 0.72, h * 0.36, s)}`;

  function pagoda(x, y, s, n = 5, col = '#d9361e') {
    let o = '', cy = 0;
    for (let i = 0; i < n; i++) {
      const w = 62 - i * 7, cw = 32 - i * 3.6;
      o += `<rect x="${-cw}" y="${cy - 26}" width="${cw * 2}" height="26" fill="${col}"/><rect x="${cw * 0.25}" y="${cy - 26}" width="${cw * 0.75}" height="26" fill="#000" opacity=".2"/>`;
      o += `<rect x="${-cw * 0.35}" y="${cy - 19}" width="${cw * 0.7}" height="19" fill="#ffe3b0"/>`;
      o += `<path d="M${-w - 6} ${cy - 25}Q${-w * 0.6} ${cy - 30} ${-cw * 0.8} ${cy - 42}H${cw * 0.8}Q${w * 0.6} ${cy - 30} ${w + 6} ${cy - 25}Q0 ${cy - 32} ${-w - 6} ${cy - 25}Z" fill="#232a6e"/><path d="M${-w - 6} ${cy - 25}Q0 ${cy - 32} ${w + 6} ${cy - 25}L${w - 4} ${cy - 21}Q0 ${cy - 27} ${-w + 4} ${cy - 21}Z" fill="#141a4a"/>`;
      cy -= 40;
    }
    return `<g transform="translate(${x} ${y}) scale(${s})">${o}<path d="M0 ${cy}V${cy - 44}" stroke="#d9a441" stroke-width="4"/>${rep(4, i => `<path d="M-6 ${cy - 10 - i * 8}H6" stroke="#d9a441" stroke-width="3"/>`)}</g>`;
  }

  const torii = (x, y, s, col = '#e63b20') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-52 0L-46 -118H-32L-36 0ZM52 0L46 -118H32L36 0Z" fill="${col}"/><path d="M52 0L46 -118H40L43 0ZM-40 0L-36 -118H-32L-36 0Z" fill="#000" opacity=".2"/><rect x="-60" y="-98" width="120" height="11" fill="${col}"/><rect x="-7" y="-122" width="14" height="26" fill="${col}"/><path d="M-84 -140Q0 -122 84 -140L78 -120Q0 -108 -78 -120Z" fill="${col}"/><path d="M-90 -150Q0 -130 90 -150L84 -139Q0 -121 -84 -139Z" fill="#232a6e"/><path d="M-54 0h20v-12h-19zM54 0h-20v-12h19z" fill="#232a6e"/></g>`;

  const edificio = (x, y, w, h, col, luz, s) => {
    const a = azar(s), c = Math.floor((w - 8) / 11), f = Math.floor((h - 12) / 14);
    return `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${col}"/><rect x="${x + w * 0.7}" y="${y - h}" width="${w * 0.3}" height="${h}" fill="#000" opacity=".14"/>` + rep(c * f, i => a() > 0.45 ? `<rect x="${x + 6 + (i % c) * 11}" y="${y - h + 8 + Math.floor(i / c) * 14}" width="6" height="7" fill="${luz}" opacity="${(0.45 + a() * 0.5).toFixed(2)}"/>` : '');
  };

  const nube = (x, y, s, o = 0.9) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity="${o}"><rect x="0" y="0" width="190" height="20" rx="10"/><rect x="42" y="-16" width="110" height="20" rx="10"/><rect x="-40" y="16" width="150" height="16" rx="8"/></g>`;

  const cono = (x, base, alto, ancho, sombra, luz) => {
    const p = base - alto;
    return `<path d="M${x - ancho} ${base}C${x - ancho * 0.5} ${base - alto * 0.16} ${x - ancho * 0.28} ${p + alto * 0.3} ${x - ancho * 0.1} ${p}Q${x - ancho * 0.05} ${p - 5} ${x} ${p + 2}Q${x + ancho * 0.05} ${p - 5} ${x + ancho * 0.1} ${p}C${x + ancho * 0.28} ${p + alto * 0.3} ${x + ancho * 0.5} ${base - alto * 0.16} ${x + ancho} ${base}Z" fill="${luz}"/>
    <path d="M${x} ${p + 2}Q${x + ancho * 0.05} ${p - 5} ${x + ancho * 0.1} ${p}C${x + ancho * 0.28} ${p + alto * 0.3} ${x + ancho * 0.5} ${base - alto * 0.16} ${x + ancho} ${base}H${x + ancho * 0.2}C${x + ancho * 0.16} ${base - alto * 0.4} ${x + ancho * 0.02} ${p + alto * 0.4} ${x} ${p + 2}Z" fill="${sombra}"/>
    <path d="M${x - ancho * 0.1} ${p}Q${x - ancho * 0.05} ${p - 5} ${x} ${p + 2}Q${x + ancho * 0.05} ${p - 5} ${x + ancho * 0.1} ${p}C${x + ancho * 0.16} ${p + alto * 0.14} ${x + ancho * 0.22} ${p + alto * 0.26} ${x + ancho * 0.29} ${p + alto * 0.37}L${x + ancho * 0.2} ${p + alto * 0.31}L${x + ancho * 0.16} ${p + alto * 0.46}L${x + ancho * 0.08} ${p + alto * 0.32}L${x + ancho * 0.01} ${p + alto * 0.52}L${x - ancho * 0.07} ${p + alto * 0.32}L${x - ancho * 0.14} ${p + alto * 0.45}L${x - ancho * 0.19} ${p + alto * 0.3}L${x - ancho * 0.29} ${p + alto * 0.37}C${x - ancho * 0.22} ${p + alto * 0.26} ${x - ancho * 0.16} ${p + alto * 0.14} ${x - ancho * 0.1} ${p}Z" fill="#fff"/>
    <path d="M${x} ${p + 2}Q${x + ancho * 0.05} ${p - 5} ${x + ancho * 0.1} ${p}C${x + ancho * 0.16} ${p + alto * 0.14} ${x + ancho * 0.22} ${p + alto * 0.26} ${x + ancho * 0.29} ${p + alto * 0.37}L${x + ancho * 0.2} ${p + alto * 0.31}L${x + ancho * 0.16} ${p + alto * 0.46}L${x + ancho * 0.08} ${p + alto * 0.32}Z" fill="#c9d0f2"/>`;
  };

  const tren = `<g><path d="M-1000 0V-46H-130C-70 -46 -30 -30 0 -8Q4 0 -8 0Z" fill="#fff"/><path d="M-1000 -14H-12L-4 0H-1000Z" fill="#d5daee"/><path d="M-1000 -21H-40L-26 -14H-1000Z" fill="#1f5fd0"/><path d="M-96 -41C-74 -39 -58 -33 -46 -26H-84Z" fill="#141a4a"/>${rep(36, i => i % 9 === 8 ? `<rect x="${-980 + i * 24}" y="-40" width="13" height="38" rx="2" fill="#e4e8f6"/>` : `<rect x="${-980 + i * 24}" y="-38" width="14" height="12" rx="3" fill="#2a3590"/>`)}</g>`;

  // Portada: Fuji al amanecer, con el tren cruzando el viaducto. En pantallas anchas se ve más paisaje a la izquierda.
  const portada = ancha => `<svg viewBox="${ancha ? '-640 0 1840 900' : '0 0 1200 900'}" preserveAspectRatio="xMidYMax slice">
    <defs>
      <linearGradient id="ci" x2="0" y2="1"><stop offset="0" stop-color="#ff9ab2"/><stop offset=".55" stop-color="#ffd0c2"/><stop offset="1" stop-color="#ffeccf"/></linearGradient>
      <linearGradient id="la" x2="0" y2="1"><stop offset="0" stop-color="#f7b9bd"/><stop offset="1" stop-color="#7d92d6"/></linearGradient>
    </defs>
    <rect x="-700" width="2000" height="900" fill="url(#ci)"/>
    <g data-k=".34"><circle cx="738" cy="428" r="92" fill="#e63b20"/></g>
    <g data-k=".3">${nube(850, 300, 0.9, 0.8)}${nube(1010, 380, 0.8, 0.7)}</g>
    <g data-k=".22">${cono(600, 660, 275, 480, '#2a3590', '#4453b5')}</g>
    <g data-k=".18">${nube(330, 548, 1.05)}${nube(690, 575, 1.2)}${nube(60, 520, 1.2)}${nube(980, 535, 1.1)}${nube(-420, 548, 1.3)}</g>
    <g data-k=".1"><path d="M-700 600Q-560 550 -420 590T-150 600Q-80 610 0 620Q90 560 210 610T420 612Q500 600 560 640H700Q800 590 900 612T1300 580V680H-700Z" fill="#7480cb"/>
    <path d="M-700 640Q-500 600 -300 640T0 650Q120 615 260 642T460 650H760Q900 620 1010 640T1300 620V690H-700Z" fill="#4d5bb3"/></g>
    <rect x="-700" y="655" width="2000" height="245" fill="url(#la)"/>
    <g fill="#e63b20" opacity=".55"><rect x="690" y="672" width="110" height="7" rx="3"/><rect x="705" y="686" width="82" height="6" rx="3"/><rect x="696" y="699" width="100" height="5" rx="2"/></g>
    <g fill="#fff" opacity=".5"><rect x="410" y="680" width="120" height="4" rx="2"/><rect x="560" y="694" width="70" height="4" rx="2"/><rect x="200" y="688" width="90" height="4" rx="2"/><rect x="930" y="684" width="130" height="4" rx="2"/><rect x="-420" y="690" width="150" height="4" rx="2"/></g>
    <g><g transform="translate(0 738)"><g class="cruza">${tren}</g></g>
      <rect x="-700" y="738" width="2000" height="14" fill="#fff5f3"/><rect x="-700" y="752" width="2000" height="7" fill="#c79fb6"/>
      ${rep(17, i => `<path d="M${i * 120 - 730} 759h20v110h-20z" fill="#f3dfe3"/><path d="M${i * 120 - 717} 759h7v110h-7z" fill="#c79fb6"/>`)}</g>
    <g data-k="-.06">${pagoda(815, 850, 0.86)}${cerezo(720, 862, 140, 11)}${cerezo(940, 870, 190, 5)}${cerezo(400, 872, 205, 3)}${cerezo(1110, 880, 210, 21)}${cerezo(130, 880, 190, 17)}${cerezo(-90, 876, 160, 9)}${cerezo(-330, 880, 215, 29)}${cerezo(-560, 880, 180, 41)}</g>
    <g data-k="-.1">${rep(17, i => copa(i * 122 - 700, 884 + (i % 2) * 12, 96, 31 + i * 5))}</g>
    <g fill="#ffeef1">${rep(34, i => `<circle cx="${i * 60 - 700}" cy="${918 + (i * 7) % 5 * 3}" r="${40 + (i * 5) % 4 * 4}"/>`)}</g>
  </svg>`;

  // Paisajes de la ventanilla. Cada uno mide 800 x 300, con el piso en y=250.
  const medio = [
    // Ezeiza: el avión despegando
    `${nube(90, 210, 1)}${nube(560, 90, 0.9)}<g transform="translate(400 150) rotate(-9) scale(.86)"><path d="M-190 6C-150 -18 120 -26 168 -8Q196 2 168 14C120 30 -120 28 -190 6Z" fill="#fff"/><path d="M-190 6C-120 22 120 24 186 4Q180 12 168 14C120 30 -120 28 -190 6Z" fill="#cfd6ef"/><path d="M-186 4L-214 -62H-184L-140 -8Z" fill="#e63b20"/><path d="M-10 10L-96 86H-62L66 12Z" fill="#aeb8e0"/><path d="M-6 -16L-66 -58H-42L44 -20Z" fill="#dfe4f6"/><path d="M146 -11q18 2 26 9h-24z" fill="#232a6e"/>${rep(13, i => `<circle cx="${-112 + i * 19}" cy="-6" r="3.6" fill="#232a6e"/>`)}</g>`,
    // Tokio
    `${rep(9, i => edificio([20, 92, 150, 226, 520, 590, 640, 706, 752][i], 250, [66, 52, 70, 46, 64, 44, 60, 40, 48][i], [96, 140, 78, 120, 112, 158, 90, 134, 104][i], ['#5a68c0', '#4453b5', '#6b78cb', '#3d4a9c'][i % 4], '#ffe9a8', i * 17 + 3))}
     <path d="M302 250L352 118L364 20H368L380 118L430 250H408L380 168H352L324 250Z" fill="#e63b20"/><path d="M366 20H368L380 118L430 250H408L380 168H366Z" fill="#b82a14"/><rect x="338" y="150" width="56" height="13" fill="#fff"/><rect x="351" y="100" width="30" height="8" fill="#fff"/><rect x="329" y="196" width="74" height="6" fill="#fff"/><path d="M366 20V0" stroke="#fff" stroke-width="3"/>
     ${cerezo(466, 254, 110, 4)}${cerezo(268, 254, 92, 8)}${cerezo(120, 254, 80, 13)}${cerezo(690, 254, 96, 15)}`,
    // Fuji
    `${cono(400, 236, 206, 380, '#2a3590', '#4a59bd')}${nube(130, 170, 0.9)}${nube(520, 150, 1)}<path d="M0 240Q110 208 230 234T460 238Q660 214 800 252H0Z" fill="#3d4a9c"/>${pagoda(640, 250, 0.62)}${cerezo(560, 256, 84, 6)}${cerezo(720, 256, 110, 2)}${cerezo(110, 256, 120, 12)}${cerezo(200, 256, 84, 19)}`,
    // Kioto
    `<path d="M0 250Q180 150 400 196T800 250Z" fill="#8d4f8f"/>${pagoda(528, 250, 1)}${rep(5, i => torii(90 + i * 48, 252 + i * 3, 0.5 + i * 0.14, i % 2 ? '#e63b20' : '#cf3018'))}${rep(7, i => `<path d="M${700 + i * 15} 252Q${702 + i * 15} 140 ${694 + i * 17} ${54 + (i * 37) % 40}" stroke="${['#4f8a3a', '#6aa84a', '#3d7430'][i % 3]}" stroke-width="7" fill="none"/>`)}${cerezo(460, 256, 104, 23)}${cerezo(40, 256, 120, 27)}`,
    // Nara
    `<path d="M0 250Q220 170 430 206T800 250Z" fill="#7f9a3c"/><path d="M180 196L230 142H510L560 196L600 206H140Z" fill="#232a6e"/><path d="M250 142L286 108H454L490 142Z" fill="#2f3888"/><rect x="186" y="204" width="368" height="46" fill="#f4e6cf"/>${rep(10, i => `<rect x="${190 + i * 39}" y="204" width="9" height="46" fill="#8a3b20"/>`)}<rect x="340" y="212" width="60" height="38" fill="#3a1d1d"/><path d="M284 108q-3 -16 -12 -19M456 108q3 -16 12 -19" stroke="#d9a441" stroke-width="6" fill="none"/>
     ${[[536, 1, 1], [258, -0.86, 0.86], [690, -0.7, 0.7]].map(([x, sx, sy]) => `<g transform="translate(${x} 256) scale(${sx} ${sy})"><path d="M-46 -44C-50 -62 -20 -64 14 -62L34 -92Q38 -106 50 -104L66 -94Q68 -88 58 -87L48 -84L36 -48C34 -40 26 -38 22 -38L24 0H16L10 -36H-26L-30 0H-38L-40 -34Q-46 -38 -46 -44Z" fill="#b8692f"/><path d="M-46 -44C-40 -40 -10 -34 22 -38L24 0H16L10 -36H-26L-30 0H-38L-40 -34Q-46 -38 -46 -44Z" fill="#8f4a1c"/><path d="M44 -104q-4 -22 -16 -30M40 -118l-14 -2M50 -104q2 -22 12 -30M52 -118l13 -4" stroke="#5b2f14" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="52" cy="-97" r="2.4" fill="#1b0f0a"/>${[[-30, -54], [-16, -50], [-4, -56], [10, -51]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#ffe6c9"/>`).join('')}</g>`).join('')}${cerezo(730, 256, 120, 33)}${cerezo(30, 256, 104, 35)}`,
    // Miyajima
    `<path d="M0 236Q120 120 300 190Q430 260 560 150Q660 130 800 240H0Z" fill="#1f6f86"/><path d="M0 240Q200 190 420 224T800 244H0Z" fill="#185a70"/>${torii(400, 262, 1.42)}<g fill="#fff" opacity=".55"><rect x="290" y="262" width="70" height="4" rx="2"/><rect x="430" y="268" width="96" height="4" rx="2"/><rect x="120" y="272" width="80" height="4" rx="2"/><rect x="600" y="264" width="90" height="4" rx="2"/></g><g fill="#e63b20" opacity=".4"><rect x="322" y="266" width="36" height="5" rx="2"/><rect x="444" y="266" width="36" height="5" rx="2"/><rect x="330" y="277" width="140" height="5" rx="2"/></g>`,
    // Osaka
    `${rep(8, i => edificio([0, 62, 124, 188, 250, 622, 680, 742][i], 250, [58, 60, 50, 56, 52, 56, 58, 54][i], [130, 92, 160, 136, 180, 110, 150, 96][i], ['#3a2f8f', '#4a3fb0', '#2d2676'][i % 3], ['#ffe27a', '#8ff0ff', '#ff9fd0'][i % 3], i * 13 + 5))}
     <g transform="translate(142 0)"><path d="M226 250L240 214H440L454 250Z" fill="#8f97c4"/>${[[0, 100, 40], [1, 78, 38], [2, 56, 36]].map(([i, w, h]) => { const y = 214 - i * 44; return `<rect x="${340 - w * 0.8}" y="${y - h}" width="${w * 1.6}" height="${h}" fill="#fff"/><rect x="${340 + w * 0.3}" y="${y - h}" width="${w * 0.5}" height="${h}" fill="#c9d0f2"/><path d="M${340 - w - 8} ${y - h + 6}Q${340 - w * 0.7} ${y - h} ${340 - w * 0.6} ${y - h - 16}H${340 + w * 0.6}Q${340 + w * 0.7} ${y - h} ${340 + w + 8} ${y - h + 6}Z" fill="#1c8a78"/>${rep(4, j => `<rect x="${340 - w * 0.6 + j * w * 0.36}" y="${y - h + 14}" width="8" height="12" fill="#ffd35c"/>`)}`; }).join('')}<path d="M312 74q-2 -12 -10 -15M368 74q2 -12 10 -15" stroke="#ffd35c" stroke-width="5" fill="none"/></g>
     ${[[84, 150, '#ff5fa8', 'たこ焼'], [140, 104, '#ffd35c', '大阪'], [204, 128, '#54e0f0', 'ラーメン']].map(([x, y, c, t]) => `<rect x="${x}" y="${y}" width="30" height="${t.length * 21 + 10}" rx="5" fill="#141a4a" stroke="${c}" stroke-width="3"/>${[...t].map((l, i) => l === 'ー' ? `<path d="M${x + 15} ${y + 12 + i * 21}v13" stroke="${c}" stroke-width="3"/>` : `<text x="${x + 15}" y="${y + 24 + i * 21}" font-size="18" font-weight="700" text-anchor="middle" fill="${c}">${l}</text>`).join('')}`).join('')}`,
    // Vuelta
    ''
  ];
  medio[7] = `<g transform="translate(800 0) scale(-1 1)">${medio[0]}</g>`;

  const monte = (c1, c2) => `<path d="M-60 250Q90 128 240 196T520 150T860 250Z" fill="${c1}"/><path d="M-60 250Q160 178 380 220T860 250Z" fill="${c2}"/>`;
  const lejos = [monte('#9fb4e8', '#8ba2de'), monte('#aab4ea', '#95a1e0'), monte('#a5c6ee', '#8fb4e6'), monte('#d9a3c6', '#c78bb6'), monte('#cbd68f', '#b3c46f'), monte('#6fb7bd', '#57a3ac'), monte('#5a4bb8', '#4a3da6'), monte('#3f4796', '#363e8a')];

  // cielo arriba, cielo abajo, piso, astro, altura del astro
  const luces = [
    ['#5e7fd8', '#ffd0c2', '#5b6fc0', '#ffe9a8', 30],
    ['#7fc0f0', '#ffe0e6', '#6b78cb', '#fff6cf', 18],
    ['#ff9ab2', '#ffe6cd', '#6f8fdc', '#e63b20', 34],
    ['#ffb35c', '#ffe3c2', '#7a3f74', '#fff0c0', 28],
    ['#8fd0f0', '#fdf6d0', '#6b8a2e', '#fff6cf', 16],
    ['#ff8a5c', '#ffd98f', '#1c7f94', '#e63b20', 52],
    ['#191a5c', '#6a3fa8', '#2a2470', '#fff3c9', 20],
    ['#10143f', '#3c4aa0', '#20276a', '#fff3c9', 22]
  ];

  const poste = `<svg viewBox="0 0 640 300" preserveAspectRatio="none"><path d="M-596 40Q-276 96 44 40Q364 96 684 40M-596 62Q-276 120 44 62Q364 120 684 62" stroke="#141a4a" stroke-width="2" fill="none"/><path d="M40 300V20h9v280zM16 40h58v6h-58zM16 60h58v5h-58z" fill="#141a4a"/></svg>`;

  // Dibujos de los sellos, en una sola tinta
  const sello = {
    asakusa: `<path d="M38 34h44M42 28h36M34 40q26 -6 52 0v36q-26 6 -52 0z" fill="none" stroke="currentColor" stroke-width="4"/><path d="M34 50h52M34 66h52" stroke="currentColor" stroke-width="3"/><text x="60" y="64" font-size="15" font-weight="900" text-anchor="middle" fill="currentColor">雷門</text><path d="M60 79v12" stroke="currentColor" stroke-width="4"/>`,
    shibuya: `<g fill="currentColor">${rep(5, i => `<rect x="${30 + i * 13}" y="60" width="8" height="30" transform="skewX(-14) translate(18 0)"/>`)}</g><path d="M30 54V34h16v20M52 54V26h18v28M76 54V38h16v16" fill="none" stroke="currentColor" stroke-width="4"/>`,
    fuji: `<path d="M22 84C42 74 48 44 54 34h12C72 44 78 74 98 84Z" fill="currentColor"/><path d="M50 44l5 -8h10l5 8 2 8-5 -4-4 8-4 -7-4 7-3 -8-4 4z" fill="#fff"/><path d="M28 92h64" stroke="currentColor" stroke-width="4"/>`,
    inari: `<g color="currentColor"><path d="M34 90V46h7v44zM79 90V46h7v44zM28 52h64v6H28zM22 34q38 8 76 0l-3 10q-35 6 -70 0z" fill="currentColor"/><path d="M50 90V68h4v22zM66 90V68h4v22zM46 70h28v4H46zM43 60h34v5H43z" fill="currentColor"/></g>`,
    arashiyama: `<g fill="none" stroke="currentColor" stroke-width="7">${[34, 50, 68, 84].map((x, i) => `<path d="M${x} 92V${24 + i % 2 * 8}" stroke-dasharray="19 3"/>`).join('')}</g><path d="M50 40q12 -10 20 -8q-6 10 -20 8M68 56q12 -10 20 -8q-6 10 -20 8M34 58q-10 -8 -16 -6q4 8 16 6" fill="currentColor"/>`,
    nara: `<g transform="translate(56 92) scale(.62)"><path d="M-46 -44C-50 -62 -20 -64 14 -62L34 -92Q38 -106 50 -104L66 -94Q68 -88 58 -87L48 -84L36 -48C34 -40 26 -38 22 -38L24 0H16L10 -36H-26L-30 0H-38L-40 -34Q-46 -38 -46 -44Z" fill="currentColor"/><path d="M44 -104q-4 -14 -16 -18M50 -104q2 -14 12 -18" stroke="currentColor" stroke-width="5" fill="none"/></g>`,
    miyajima: `<path d="M38 80V46h7v34zM75 80V46h7v34zM32 50h56v6H32zM24 32q36 8 72 0l-3 10q-33 6 -66 0z" fill="currentColor"/><path d="M22 86q9 -6 19 0t19 0 19 0 19 0M32 94q9 -5 18 0t19 0 19 0" stroke="currentColor" stroke-width="4" fill="none"/>`,
    osaka: `<path d="M28 92l6 -14h52l6 14zM40 78V66h40v12zM30 66l10 -10h40l10 10zM46 56V46h28v10zM38 46l12 -14h20l12 14z" fill="currentColor"/>`
  };

  function daruma(col, sombra, dos) {
    return `<svg viewBox="0 0 120 130" aria-hidden="true"><ellipse cx="60" cy="122" rx="42" ry="6" fill="#1d2466" opacity=".18"/><path d="M60 6C98 6 112 40 110 74C108 106 88 122 60 122S12 106 10 74C8 40 22 6 60 6Z" fill="${col}"/><path d="M60 6C98 6 112 40 110 74C108 106 88 122 60 122C92 108 100 40 60 6Z" fill="${sombra}"/><path d="M60 30C86 24 96 40 93 58C90 76 76 80 60 76C44 80 30 76 27 58C24 40 34 24 60 30Z" fill="#fff1dc"/><path d="M32 40q12 -10 24 0M88 40q-12 -10 -24 0" stroke="#1b1230" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="45" cy="54" r="9.5" fill="#fff"/><circle cx="75" cy="54" r="9.5" fill="#fff"/><circle cx="45" cy="54" r="6" fill="#1b1230"/><circle class="ojo${dos ? ' si' : ''}" cx="75" cy="54" r="6" fill="#1b1230"/><path d="M52 68q8 5 16 0" stroke="#1b1230" stroke-width="3.4" fill="none" stroke-linecap="round"/><g stroke="#ffd35c" stroke-width="4" fill="none" stroke-linecap="round"><path d="M22 84q14 12 28 12M98 84q-14 12 -28 12M30 100q10 8 22 8M90 100q-10 8 -22 8"/></g><circle cx="60" cy="98" r="9" fill="#ffd35c"/></svg>`;
  }

  return { portada, medio, lejos, luces, poste, sello, daruma };
})();
