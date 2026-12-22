// Colmeia Feliz 2.0: catálogo de enfeites da loja.
// Cada enfeite tem: c categoria, n nome (PT, EN, ES), p preço, lv nível, b pontos de beleza, fp tamanho no chão [largura, fundo] em metros,
// f desenho 3D feito com peças simples (P.b caixa, P.c cilindro, P.s esfera, P.k cone, P.t anel, P.l luz, P.g parte que mexe),
// seat lugares onde os visitantes sentam [x, z, direção], fx efeito, fes festa do ano (só vende na época), w mundo, old desenho antigo.
// A frente do enfeite olha para +z. O chão fica em y = 0.
(function () {
  const C = window.CF2, PI = Math.PI;
  const W1 = 0xc98b4f, W2 = 0x8a5a33, W3 = 0x6b4226, RED = 0xff6f61, YEL = 0xffd23f, BLU = 0x5ec8ff, GRN = 0x58b84c, LGR = 0x8be37a, PNK = 0xff8fb1,
    PUR = 0xc79bff, ORG = 0xff9a1f, WHT = 0xfafafa, STN = 0xb8b2a8, DST = 0x8f8a82, BLK = 0x2a2a2a, CRM = 0xf3e2c0, LEAF = 0x6fcf5f, SAND = 0xf2d48a, TER = 0xd9774a;
  const GOLD = { c: 0xffd23f, o: { metalness: .6, roughness: .3 } }, WATER = { c: 0x6cc6ff, o: { roughness: .12 } }, MET = { c: 0x8a96a3, o: { metalness: .5, roughness: .4 } },
    GLASS = { c: 0xd8f3ff, o: { transparent: true, opacity: .35 } }, STREAM = { c: 0x9be0ff, o: { transparent: true, opacity: .7 } };

  // ---- peças que se repetem ----
  const flowers = (P, x, z, n, r, cols, y) => { y = y || 0; for (let i = 0; i < n; i++) { const a = i * 2.4, d = r * Math.sqrt((i + .5) / n), fx = x + Math.cos(a) * d, fz = z + Math.sin(a) * d; P.c(GRN, fx, y + .1, fz, .025, .2); P.s(cols[i % cols.length], fx, y + .23, fz, .085) } };
  const row = (P, x0, x1, z, n, cols, y) => { for (let i = 0; i < n; i++) { const fx = x0 + (x1 - x0) * (i + .5) / n; P.c(GRN, fx, y + .1, z + (i % 2 ? .08 : -.08), .025, .2); P.s(cols[i % cols.length], fx, y + .23, z + (i % 2 ? .08 : -.08), .085) } };
  const bush = (P, x, z, s, c) => { P.s(c || LEAF, x, .3 * s, z, .42 * s, .32 * s, .42 * s); P.s(c || LEAF, x + .25 * s, .25 * s, z + .1 * s, .3 * s, .25 * s, .3 * s) };
  const rock = (P, x, z, s, c) => P.s(c || STN, x, .12 * s, z, .3 * s, .2 * s, .26 * s);
  const eyes = (Q, y, z, dx, r) => { for (const sx of [-1, 1]) Q.s(BLK, sx * dx, y, z, r || .03) };
  const hang = (P, x0, x1, y, sag, n, cb) => { for (let i = 0; i <= n; i++) { const k = i / n, x = x0 + (x1 - x0) * k, yy = y - Math.sin(k * PI) * sag; cb(x, yy, i) } };
  const rope = (P, c, x0, x1, y, sag, z) => { const n = 8; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, xa = x0 + (x1 - x0) * a, xb = x0 + (x1 - x0) * b, ya = y - Math.sin(a * PI) * sag, yb = y - Math.sin(b * PI) * sag, L = Math.hypot(xb - xa, yb - ya), o = P.c(c, (xa + xb) / 2, (ya + yb) / 2, z || 0, .015, L); o.rotation.z = PI / 2 - Math.atan2(yb - ya, xb - xa) } };
  // bicho de quatro patas
  const quad = (P, o) => {
    const Q = o.an ? P.g(o.an, o.x || 0, o.y || 0, o.z || 0, o.sp || 1, o.ph) : P.n(o.x || 0, o.y || 0, o.z || 0); Q.o.rotation.y = o.ry || 0; Q.o.scale.setScalar(o.s || 1);
    const c = o.c, L = o.leg || .3, B = L + .2, hz = .46, hy = B + .2;
    Q.s(c, 0, B, 0, .3, .25, .46); if (o.b) Q.s(o.b, 0, B - .07, .03, .24, .2, .38);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) Q.c(o.lc || c, sx * .16, L / 2, sz * .26, .07, L);
    if (o.sp) [[.2, .12, .12], [-.18, .08, -.16], [.05, .2, -.28], [-.1, .16, .22]].forEach(([a, b, d]) => Q.s(o.sp, a * 1.05, B + b, d, .13, .1, .13));
    Q.s(o.h || c, 0, hy, hz, .22, .2, .22); Q.s(o.n || o.b || c, 0, hy - .06, hz + .18, .12, .09, .1); Q.s(BLK, 0, hy - .02, hz + .28, .035);
    eyes(Q, hy + .06, hz + .18, .1);
    if (o.e === 'pt') for (const sx of [-1, 1]) { const e = Q.k(o.ec || c, sx * .12, hy + .22, hz - .02, .07, .16, 4); e.rotation.z = -sx * .2 }
    else if (o.e === 'cai') for (const sx of [-1, 1]) { const e = Q.s(o.ec || c, sx * .2, hy - .02, hz - .02, .06, .15, .1); e.rotation.z = sx * .35 }
    else for (const sx of [-1, 1]) Q.s(o.ec || c, sx * .15, hy + .17, hz - .04, .08, .08, .04);
    if (o.horn) for (const sx of [-1, 1]) { const h = Q.k(o.horn, sx * .16, hy + .2, hz - .06, .04, .16, 8); h.rotation.z = -sx * .5 }
    const T = o.wag ? Q.g('wag', 0, B + .08, -.42, 1) : Q;
    if (o.t === 'enr') T.t(o.tc || c, 0, o.wag ? 0 : B + .1, o.wag ? -.06 : -.5, .07, .025, PI * 1.6, 0, PI / 2);
    else if (o.t === 'fofo') T.s(o.tc || WHT, 0, o.wag ? 0 : B + .05, o.wag ? -.04 : -.46, .12);
    else { const t = T.c(o.tc || c, 0, o.wag ? .12 : B + .18, o.wag ? -.1 : -.52, .04, .34); t.rotation.x = -.7 }
    return Q
  };
  // passarinho, galinha, pato
  const bird = (P, o) => {
    const Q = o.an ? P.g(o.an, o.x || 0, o.y || 0, o.z || 0, o.sp || 1, o.ph) : P.n(o.x || 0, o.y || 0, o.z || 0); Q.o.rotation.y = o.ry || 0; Q.o.scale.setScalar(o.s || 1);
    const L = o.lg == null ? .12 : o.lg, B = L + .2;
    Q.s(o.c, 0, B, 0, .2, .19, .26); for (const sx of [-1, 1]) Q.s(o.w || o.c, sx * .17, B + .02, -.02, .05, .13, .2);
    Q.s(o.h || o.c, 0, B + .2, .17, .13); const bk = Q.k(o.bk || ORG, 0, B + .18, .3 + (o.bl || .1) / 2, .045, o.bl || .1, 8); bk.rotation.x = PI / 2;
    eyes(Q, B + .24, .26, .07, .025);
    if (L > .04) for (const sx of [-1, 1]) Q.c(o.lc || ORG, sx * .07, L / 2, 0, .02, L);
    if (o.cr) Q.s(o.cr, 0, B + .35, .15, .03, .07, .08);
    const t = Q.b(o.t || o.c, 0, B + .08, -.28, .16, .05, .2); t.rotation.x = .5;
    return Q
  };
  const bunny = (P, o) => {
    const Q = P.n(o.x || 0, 0, o.z || 0, o.ry, o.s); const c = o.c;
    Q.s(c, 0, .28, 0, .26, .28, .3); Q.s(c, 0, .62, .1, .19); for (const sx of [-1, 1]) { const e = Q.s(c, sx * .08, .92, .04, .05, .2, .06); e.rotation.z = -sx * .15; Q.s(PNK, sx * .08, .92, .07, .025, .14, .02) }
    Q.s(WHT, 0, .26, -.3, .1); Q.s(PNK, 0, .6, .29, .03); eyes(Q, .66, .26, .08, .025); for (const sx of [-1, 1]) Q.s(c, sx * .14, .06, .16, .08, .06, .14);
    return Q
  };
  const bee = (Q, x, y, z, s) => { const B = Q.n(x, y, z, 0, s); B.s(YEL, 0, 0, 0, .5, .42, .62); for (const zz of [-.18, .12]) B.s(BLK, 0, 0, zz, .51, .43, .08); B.s(BLK, 0, .06, .5, .34); eyes(B, .14, .78, .14, .06); return B };
  const house = (P, c, rf, w, h, d) => { P.b(c, 0, h / 2, 0, w, h, d); const r = P.k(rf, 0, h + .38 * w / 1.6, 0, w * .78, .55 * w / 1.6, 4); r.rotation.y = PI / 4 };

  // ---- categorias ----
  C.DCAT = [
    ['parque', '🛝', ['Parquinho', 'Playground', 'Parque']],
    ['jardim', '🌷', ['Jardim', 'Garden', 'Jardín']],
    ['luz', '🏮', ['Luz e noite', 'Lights', 'Luces']],
    ['agua', '💧', ['Água', 'Water', 'Agua']],
    ['bichos', '🐾', ['Bichos', 'Animals', 'Animales']],
    ['abelhas', '🐝', ['Abelhas', 'Bees', 'Abejas']],
    ['gigante', '🎡', ['Gigantes', 'Giants', 'Gigantes']],
    ['festa', '🎉', ['Festas do ano', 'Holidays', 'Fiestas']],
    ['mundo', '🌎', ['Do mundo', 'Local', 'Del mundo']]
  ];
  // festas: em que dias do ano cada uma vende os enfeites dela (on) e enfeita a barraca e o porto (g: cores e forma do varal).
  // Quando duas caem juntas, a primeira da lista manda no varal, no aviso e no presente do dia. Mês em md() começa em 0 (janeiro).
  const easter = y => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = (h + l - 7 * m + 114) % 31 + 1; return new Date(y, mo - 1, da) };
  const md = d => d.getMonth() * 100 + d.getDate();
  const pas = d => Math.floor((d - easter(d.getFullYear())) / 864e5); // dias desde a Páscoa (o Carnaval é 47 dias antes)
  C.FES = {
    ano: { ic: '🎆', n: ['Ano Novo', 'New Year', 'Año Nuevo'], w: ['fim de dezembro', 'late December', 'fin de diciembre'], g: { c: [WHT, YEL, 0xd8e4f0], s: 'star' }, on: d => md(d) >= 1126 || md(d) <= 10 },
    natal: { ic: '🎄', n: ['Natal', 'Christmas', 'Navidad'], w: ['nov. a jan.', 'Nov to Jan', 'nov. a ene.'], g: { c: [RED, YEL, 0x8be37a, BLU], s: 'luz' }, on: d => md(d) >= 1015 || md(d) <= 6 },
    carnaval: { ic: '🎭', n: ['Carnaval', 'Carnival', 'Carnaval'], w: ['perto do Carnaval', 'around Carnival', 'cerca del Carnaval'], g: { c: [PUR, YEL, LGR, PNK, BLU, ORG], s: 'flag' }, on: d => pas(d) >= -61 && pas(d) <= -46 },
    junina: { ic: '🌽', n: ['Festa Junina', 'June Festival', 'Fiesta de Junio'], w: ['jun. e jul.', 'Jun and Jul', 'jun. y jul.'], g: { c: [RED, YEL, BLU, LGR, PNK, ORG], s: 'flag' }, on: d => md(d) >= 501 && md(d) <= 631 },
    pascoa: { ic: '🐰', n: ['Páscoa', 'Easter', 'Pascua'], w: ['perto da Páscoa', 'around Easter', 'cerca de Pascua'], g: { c: [PNK, BLU, YEL, PUR, LGR], s: 'ovo' }, on: d => pas(d) >= -21 && pas(d) <= 7 },
    abelhas: { ic: '🐝', n: ['Dia Mundial das Abelhas', 'World Bee Day', 'Día Mundial de las Abejas'], w: ['maio', 'May', 'mayo'], g: { c: [YEL, BLK], s: 'flag' }, on: d => md(d) >= 410 && md(d) <= 431 },
    folclore: { ic: '🌪️', n: ['Mês do Folclore', 'Folklore Month', 'Mes del Folclore'], w: ['agosto', 'August', 'agosto'], g: { c: [RED, LGR, ORG], s: 'flag' }, on: d => md(d) >= 701 && md(d) <= 731 },
    primavera: { ic: '🌸', n: ['Festa da Primavera', 'Spring Festival', 'Fiesta de la Primavera'], w: ['fim de setembro', 'late September', 'fin de septiembre'], g: { c: [PNK, YEL, PUR, WHT], s: 'flor' }, on: d => md(d) >= 815 && md(d) <= 830 },
    criancas: { ic: '🎈', n: ['Dia das Crianças', "Children's Day", 'Día del Niño'], w: ['outubro', 'October', 'octubre'], g: { c: [RED, BLU, YEL, LGR, PNK], s: 'bola' }, on: d => md(d) >= 901 && md(d) <= 920 }
  };
  // um penduricalho da festa pendurado em (0, 0, 0); c é a cor
  C.PEND = (Q, g, c, i) => {
    if (g.s === 'luz') Q.l(c, 0, -.09, 0, .07, .09, .07);
    else if (g.s === 'star') Q.st(c, 0, -.14, 0, .12, .04, 1);
    else if (g.s === 'ovo') Q.s(c, 0, -.14, 0, .09, .13, .09);
    else if (g.s === 'bola') Q.s(c, 0, .12, 0, .12, .15, .12).rotation.z = i % 2 ? .15 : -.15;
    else if (g.s === 'flor') { for (let j = 0; j < 5; j++) { const q = j / 5 * PI * 2; Q.s(c, Math.cos(q) * .07, -.11 + Math.sin(q) * .07, 0, .055, .055, .03) } Q.s(ORG, 0, -.11, .03, .04) }
    else { const f = Q.kl(c, 0, -.13, 0, .13, .22, 3); f.rotation.x = PI; f.scale.z *= .15 }
  };
  // varal da festa: n penduricalhos entre x0 e x1, na altura y (g vem de FES, e é o tamanho deles)
  C.VARAL = (P, g, x0, x1, y, sag, z, n, e) => {
    rope(P, 0xe8d2a0, x0, x1, y, sag, z);
    for (let i = 0; i < n; i++) { const k = (i + .5) / n; C.PEND(P.n(x0 + (x1 - x0) * k, y - Math.sin(k * PI) * sag, z, 0, e || 1), g, g.c[i % g.c.length], i) }
  };
  C.FX = {
    bird: ['Atrai passarinhos', 'Attracts birds', 'Atrae pajaritos'],
    hotel: ['Flores perto recebem mais visitas das abelhas', 'Nearby flowers get more bee visits', 'Las flores cercanas reciben más visitas de abejas'],
    fact: ['Toque nela para ler uma curiosidade', 'Tap it to read a fun fact', 'Tócalo para leer un dato curioso'],
    seat: ['Visitantes sentam aqui', 'Visitors sit here', 'Los visitantes se sientan aquí'],
    luz: ['Brilha à noite', 'Glows at night', 'Brilla de noche']
  };

  C.D = {
    // ---------------- Parquinho ----------------
    balanco: { c: 'parque', n: ['Balanço', 'Swing', 'Columpio'], p: 180, lv: 3, b: 3, fp: [2.2, 1.4], old: 1 },
    escorregador: {
      c: 'parque', n: ['Escorregador', 'Slide', 'Tobogán'], p: 160, lv: 4, b: 3, fp: [1.4, 3],
      f: P => { for (const x of [-.4, .4]) { P.c(MET, x, .78, -1.2, .05, 1.56); P.c(MET, x, .78, -.55, .05, 1.56) } for (let i = 0; i < 4; i++) P.b(MET, 0, .3 + i * .33, -1.2, .8, .05, .06); P.b(YEL, 0, 1.5, -.88, .9, .08, .8); P.b(RED, 0, 1.75, -1.25, .9, .45, .05); const s = P.b(BLU, 0, .85, .45, .7, .06, 2.15); s.rotation.x = .62; for (const x of [-.38, .38]) { const r = P.b(BLU, x, .93, .45, .06, .16, 2.15); r.rotation.x = .62 } }
    },
    gangorra: {
      c: 'parque', n: ['Gangorra', 'Seesaw', 'Subibaja'], p: 120, lv: 3, b: 2, fp: [3, 1],
      f: P => { const k = P.k(RED, 0, .3, 0, .32, .6, 4); k.rotation.y = PI / 4; const G = P.g('rock', 0, .62, 0); G.b(YEL, 0, 0, 0, 2.8, .08, .34); for (const x of [-1.2, 1.2]) { G.b(RED, x, .06, 0, .42, .06, .36); const h = G.c(MET, x * .78, .2, 0, .03, .34); G.b(MET, x * .78, .37, 0, .04, .04, .3) } }
    },
    giragira: {
      c: 'parque', n: ['Gira-gira', 'Merry-go-round', 'Carrusel'], p: 200, lv: 6, b: 3, fp: [2.4, 2.4],
      f: P => { P.c(DST, 0, .08, 0, .3, .16); const G = P.g('spin', 0, .22, 0, .7); G.c(YEL, 0, 0, 0, 1.05, .08); for (let i = 0; i < 4; i++) G.b([RED, BLU, LGR, PUR][i], 0, .045, 0, 2.08, .012, .26, i * PI / 4); G.c(RED, 0, .06, 0, .2, .06); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; G.c(MET, Math.cos(a) * .62, .33, Math.sin(a) * .62, .03, .6) } G.t(MET, 0, .63, 0, .62, .03, PI * 2, PI / 2) }
    },
    casinhaB: {
      c: 'parque', n: ['Casinha de brincar', 'Playhouse', 'Casita de juegos'], p: 200, lv: 5, b: 3, fp: [2, 2],
      f: P => { house(P, 0xffe27a, RED, 1.6, 1.2, 1.4); P.b(W2, 0, .45, .71, .45, .8, .03); P.s(GOLD, .14, .45, .73, .03); P.b(BLU, .52, .8, .71, .34, .3, .03); P.b(WHT, .52, .8, .725, .04, .3, .01); P.b(WHT, .52, .8, .725, .34, .04, .01); P.b(BLU, -.81, .8, 0, .03, .3, .34); flowers(P, -.55, .95, 4, .2, [PNK, YEL]) }
    },
    trepa: {
      c: 'parque', n: ['Trepa-trepa', 'Climbing frame', 'Trepador'], p: 140, lv: 5, b: 2, fp: [2, 2],
      f: P => { const cs = [RED, BLU, YEL, LGR]; let i = 0; for (const x of [-.75, .75]) for (const z of [-.75, .75]) P.c(cs[i++], x, .78, z, .055, 1.56); for (const y of [.5, 1, 1.5]) { for (const z of [-.75, .75]) P.b(MET, 0, y, z, 1.5, .05, .05); for (const x of [-.75, .75]) P.b(MET, x, y, 0, .05, .05, 1.5) } P.b(YEL, 0, 1.53, 0, 1.4, .06, 1.4) }
    },
    areia: {
      c: 'parque', n: ['Tanque de areia', 'Sandbox', 'Arenero'], p: 80, lv: 2, b: 2, fp: [2, 2],
      f: P => { for (const s of [-1, 1]) { P.b(W1, s * .9, .15, 0, .2, .3, 2); P.b(W1, 0, .15, s * .9, 2, .3, .2) } P.b(SAND, 0, .12, 0, 1.6, .2, 1.6); P.s(SAND, -.3, .22, .2, .45, .16, .38); P.ct(RED, .4, .36, -.3, .16, .12, .26); P.t(RED, .4, .5, -.3, .14, .015, PI); P.b(BLU, .05, .25, .45, .07, .02, .4); P.s(BLU, .05, .25, .68, .09, .02, .09); P.s(YEL, -.45, .32, -.4, .14, .1, .14) }
    },
    amarelinha: {
      c: 'parque', n: ['Amarelinha', 'Hopscotch', 'Rayuela'], p: 30, lv: 1, b: 1, fp: [1, 3],
      f: P => { const q = (x, z, c) => P.b(c, x, .03, z, .42, .03, .42); q(0, 1.2, WHT); q(-.22, .75, PNK); q(.22, .75, YEL); q(0, .3, BLU); q(-.22, -.15, LGR); q(.22, -.15, ORG); q(0, -.6, PUR); P.c(RED, 0, .03, -1.15, .36, .03, .28); P.s(DST, .3, .06, 1.25, .06, .04, .06) }
    },
    cavalinho: {
      c: 'parque', n: ['Cavalinho de mola', 'Spring rider', 'Caballito de resorte'], p: 90, lv: 3, b: 2, fp: [1.2, 1.4],
      f: P => { P.c(DST, 0, .05, 0, .42, .1); for (let i = 0; i < 4; i++) P.t(MET, 0, .16 + i * .1, 0, .12, .025, PI * 2, PI / 2); const G = P.g('rockx', 0, .55, 0, 1.2); G.s(PNK, 0, .12, 0, .2, .2, .4); const n = G.c(PNK, 0, .35, .3, .09, .36); n.rotation.x = .5; G.s(PNK, 0, .55, .45, .14, .15, .22); eyes(G, .62, .6, .09); for (const sx of [-1, 1]) G.k(PNK, sx * .07, .74, .4, .04, .1, 4); for (let i = 0; i < 4; i++) G.s(YEL, 0, .5 - i * .1, .25 - i * .08, .05); G.c(MET, 0, .5, .38, .02, .3).rotation.z = PI / 2; G.s(YEL, 0, .1, -.42, .08, .2, .08); for (const sx of [-1, 1]) G.c(PNK, sx * .14, -.05, .15, .05, .25) }
    },
    pneu: {
      c: 'parque', n: ['Balanço de pneu', 'Tire swing', 'Columpio de neumático'], p: 110, lv: 4, b: 2, fp: [1.6, 1.6],
      f: P => { P.c(W2, -.6, 1.1, 0, .09, 2.2); P.b(W2, -.12, 2.15, 0, 1.06, .12, .14); const G = P.g('swing', .25, 2.1, 0, .9); G.c(0xe8d2a0, 0, -.55, 0, .015, 1.1); G.t(BLK, 0, -1.33, 0, .3, .1, PI * 2) }
    },
    // ---------------- Jardim ----------------
    banco: { c: 'jardim', n: ['Banquinho', 'Little bench', 'Banquito'], p: 60, lv: 1, b: 1, fp: [1.8, 1], old: 1, seat: [[-.4, .1, 0], [.4, .1, 0]] },
    cerca: {
      c: 'jardim', n: ['Cerquinha', 'Little fence', 'Cerquita'], p: 20, lv: 1, b: 1, fp: [2, .5],
      f: P => { for (const x of [-.9, -.45, 0, .45, .9]) { P.b(WHT, x, .4, 0, .12, .8, .06); const t = P.k(WHT, x, .86, 0, .085, .14, 4); t.rotation.y = PI / 4 } for (const y of [.25, .6]) P.b(WHT, 0, y, -.05, 1.95, .08, .04) }
    },
    caminho: {
      c: 'jardim', n: ['Caminho de pedras', 'Stone path', 'Camino de piedras'], p: 20, lv: 1, b: 1, fp: [1, 2],
      f: P => { [[-.15, -.7, .3], [.2, -.22, .28], [-.12, .3, .3], [.18, .78, .26]].forEach(([x, z, r], i) => P.c(i % 2 ? STN : 0xc9c2b6, x, .04, z, r, .08, r * .82, 10)); P.s(LEAF, .38, .05, -.5, .08, .05, .08); P.s(LEAF, -.38, .05, .55, .08, .05, .08) }
    },
    vaso: {
      c: 'jardim', n: ['Vaso de flores', 'Flower pot', 'Maceta'], p: 25, lv: 1, b: 1, fp: [.8, .8],
      f: P => { P.ct(TER, 0, .25, 0, .32, .24, .5); P.c(0xb85f38, 0, .5, 0, .34, .06); P.c(W3, 0, .51, 0, .29, .04); flowers(P, 0, 0, 5, .2, [RED, YEL, PNK], .5) }
    },
    arco: { c: 'jardim', n: ['Arco de flores', 'Flower arch', 'Arco de flores'], p: 150, lv: 5, b: 3, fp: [2.4, .8], old: 1, sc: 1.4 },
    bebedouro: {
      c: 'jardim', n: ['Bebedouro de passarinho', 'Bird bath', 'Bebedero de pájaros'], p: 120, lv: 4, b: 2, fp: [1, 1], fx: 'bird',
      f: P => { P.ct(STN, 0, .4, 0, .12, .22, .8); P.ct(STN, 0, .86, 0, .45, .2, .16); P.c(WATER, 0, .93, 0, .38, .03); bird(P, { x: .32, y: .9, z: 0, ry: -PI / 2, s: .5, c: BLU, h: BLU, bk: BLK, lg: .06, lc: BLK }) }
    },
    floreira: {
      c: 'jardim', n: ['Floreira', 'Planter box', 'Jardinera'], p: 45, lv: 2, b: 2, fp: [1.6, .8],
      f: P => { P.b(W1, 0, .22, 0, 1.5, .44, .66); P.b(W2, 0, .45, 0, 1.56, .06, .72); P.b(W3, 0, .45, 0, 1.4, .04, .56); row(P, -.65, .65, -.1, 7, [PUR, YEL, RED], .45); row(P, -.6, .6, .14, 6, [WHT, PNK], .45) }
    },
    pergolado: {
      c: 'jardim', n: ['Pergolado com flores', 'Flower pergola', 'Pérgola con flores'], p: 220, lv: 8, b: 4, fp: [2.4, 2.4], seat: [[-.35, -.5, 0], [.35, -.5, 0]],
      f: P => { for (const x of [-1, 1]) for (const z of [-1, 1]) P.b(W1, x, 1.1, z, .14, 2.2, .14); for (const x of [-1.05, 1.05]) P.b(W2, x, 2.25, 0, .12, .14, 2.5); for (let i = -2; i <= 2; i++) P.b(W2, 0, 2.36, i * .48, 2.5, .1, .08); for (let i = 0; i < 14; i++) { const a = i * 2.4, x = Math.cos(a) * (.4 + i % 3 * .3), z = Math.sin(a) * (.5 + i % 2 * .4); P.s(GRN, x, 2.45, z, .3, .14, .3); if (i % 2) P.s(i % 4 === 1 ? PNK : PUR, x + .1, 2.5, z, .09) } for (const x of [-1, 1]) for (let y = .3; y < 2.2; y += .45) P.s(GRN, x, y, 1.05, .12, .16, .08); P.b(W1, 0, .45, -.75, 1.4, .08, .45); P.b(W1, 0, .75, -.95, 1.4, .4, .06); for (const x of [-.6, .6]) P.b(W2, x, .22, -.75, .08, .44, .4) }
    },
    mesa: {
      c: 'jardim', n: ['Mesa de piquenique', 'Picnic table', 'Mesa de pícnic'], p: 110, lv: 4, b: 2, fp: [2, 2], seat: [[-.4, -.72, 0], [.4, -.72, 0], [-.4, .72, PI], [.4, .72, PI]],
      f: P => { P.b(W1, 0, .75, 0, 1.8, .08, .8); P.b(0xff9fbf, 0, .8, 0, 1.2, .01, .82); for (let i = -2; i <= 2; i++) P.b(WHT, i * .24, .805, 0, .12, .012, .82); for (const x of [-.7, .7]) P.b(W2, x, .37, 0, .1, .74, .6); for (const z of [-.75, .75]) { P.b(W1, 0, .45, z, 1.8, .07, .3); for (const x of [-.7, .7]) P.b(W2, x, .22, z, .08, .44, .08) } P.ct(W1, .35, .9, 0, .17, .14, .16); P.t(W2, .35, .98, 0, .14, .015, PI); P.ct(GOLD, -.35, .88, .05, .09, .1, .16); P.c(ORG, -.35, .97, .05, .1, .03) }
    },
    carrinho: {
      c: 'jardim', n: ['Carrinho de mão com flores', 'Wheelbarrow of flowers', 'Carretilla con flores'], p: 70, lv: 3, b: 2, fp: [1.8, 1],
      f: P => { P.b(RED, .05, .55, 0, 1, .34, .64); P.b(W3, .05, .71, 0, .9, .04, .55); const w = P.c(BLK, .7, .22, 0, .22, .1); w.rotation.x = PI / 2; P.c(MET, .7, .22, 0, .06, .12).rotation.x = PI / 2; for (const z of [-.25, .25]) { P.b(W2, -.6, .5, z, .7, .06, .06); P.c(MET, -.2, .2, z, .03, .4) } flowers(P, .05, 0, 9, .36, [YEL, PNK, WHT, PUR], .72) }
    },
    pedras: {
      c: 'jardim', n: ['Jardim de pedras', 'Rock garden', 'Jardín de rocas'], p: 50, lv: 2, b: 1, fp: [1.6, 1.6],
      f: P => { rock(P, -.3, -.2, 1.6); rock(P, .35, -.35, 1.1, DST); rock(P, .1, .4, 1.2); rock(P, -.45, .45, .7, DST); rock(P, .55, .3, .6); P.s(0x7fbf5a, .25, .1, .05, .12, .1, .12); flowers(P, -.05, .05, 3, .15, [WHT, YEL]) }
    },
    toco: {
      c: 'jardim', n: ['Toco com cogumelos', 'Stump with mushrooms', 'Tocón con hongos'], p: 35, lv: 2, b: 1, fp: [1.1, 1.1], seat: [[0, 0, 0]],
      f: P => { P.c(W2, 0, .22, 0, .38, .44); P.c(0xe0b07a, 0, .445, 0, .35, .01); P.t(W1, 0, .45, 0, .22, .015, PI * 2, PI / 2); for (const [x, z, s] of [[.42, .2, 1], [.35, -.3, .7], [-.4, .3, .8]]) { P.c(WHT, x, .08 * s, z, .04 * s, .16 * s); P.s(RED, x, .17 * s, z, .13 * s, .07 * s, .13 * s); P.s(WHT, x + .05 * s, .22 * s, z, .025 * s) } }
    },
    cercaViva: {
      c: 'jardim', n: ['Cerca-viva', 'Hedge', 'Seto'], p: 40, lv: 3, b: 1, fp: [2, .8],
      f: P => { P.b(0x4fa845, 0, .4, 0, 1.9, .8, .6); for (let i = 0; i < 5; i++) P.s(LEAF, -.8 + i * .4, .8, 0, .26, .16, .32); for (let i = 0; i < 4; i++) P.s(i % 2 ? WHT : PNK, -.6 + i * .4, .55, .31, .05) }
    },
    rede: {
      c: 'jardim', n: ['Rede de descanso', 'Hammock', 'Hamaca'], p: 150, lv: 6, b: 2, fp: [3.2, 1], seat: [[0, .05, 0]],
      f: P => { for (const x of [-1.4, 1.4]) { P.c(W2, x, .8, 0, .08, 1.6); P.s(W1, x, 1.62, 0, .1) } P.s(RED, 0, .62, 0, .95, .14, .38); P.s(YEL, 0, .6, 0, .96, .13, .2); P.s(BLU, 0, .58, 0, .97, .12, .06); P.ln(0xe8d2a0, -1.4, 1.5, 0, -.92, .66, 0, .02); P.ln(0xe8d2a0, 1.4, 1.5, 0, .92, .66, 0, .02) }
    },
    cadeira: {
      c: 'jardim', n: ['Cadeira de balanço', 'Rocking chair', 'Mecedora'], p: 90, lv: 4, b: 2, fp: [1, 1.2], seat: [[0, .1, 0]],
      f: P => { const G = P.g('rockx', 0, 0, 0, .8); for (const x of [-.3, .3]) { G.t(W2, x, .5, 0, .5, .035, PI * .5, 0, PI / 2, PI * 1.25); G.b(W2, x, .45, -.05, .05, .5, .05); G.b(W2, x, .75, -.3, .05, .7, .05).rotation.x = -.15; G.b(W1, x, .7, .1, .05, .05, .55) } G.b(W1, 0, .45, 0, .68, .06, .6); G.b(W1, 0, .9, -.33, .62, .55, .05).rotation.x = -.15; G.b(PNK, 0, .5, 0, .5, .05, .45) }
    },
    // ---------------- Luz e noite ----------------
    poste: {
      c: 'luz', n: ['Poste de luz', 'Lamp post', 'Farola'], p: 60, lv: 2, b: 1, fp: [.6, .6], fx: 'luz',
      f: P => { P.c(0x3b4a5a, 0, .1, 0, .16, .2); P.c(0x3b4a5a, 0, 1.05, 0, .06, 2.1); P.k(0x3b4a5a, 0, 2.42, 0, .24, .16, 8); P.l(0xfff1a8, 0, 2.2, 0, .2) }
    },
    lanterna: {
      c: 'luz', n: ['Lanterna', 'Lantern', 'Linterna'], p: 40, lv: 2, b: 1, fp: [.6, .6], fx: 'luz',
      f: P => { P.c(BLK, 0, .45, 0, .04, .9); P.b(BLK, 0, .92, 0, .3, .04, .3); for (const x of [-.13, .13]) for (const z of [-.13, .13]) P.b(BLK, x, 1.08, z, .03, .32, .03); P.l(0xffe08a, 0, 1.08, 0, .1, .13, .1); P.b(BLK, 0, 1.25, 0, .34, .04, .34); const k = P.k(BLK, 0, 1.36, 0, .24, .18, 4); k.rotation.y = PI / 4 }
    },
    varal: {
      c: 'luz', n: ['Varal de luzinhas', 'String lights', 'Guirnalda de luces'], p: 120, lv: 5, b: 2, fp: [3.2, .6], fx: 'luz',
      f: P => { for (const x of [-1.45, 1.45]) P.c(W2, x, .9, 0, .06, 1.8); rope(P, BLK, -1.45, 1.45, 1.75, .35); hang(P, -1.3, 1.3, 1.65, .34, 8, (x, y, i) => P.l([0xff6f61, 0xffd23f, 0x8be37a, 0x5ec8ff, 0xc79bff][i % 5], x, y - .08, 0, .07, .09, .07)) }
    },
    vagalume: {
      c: 'luz', n: ['Vaga-lumes no pote', 'Firefly jar', 'Frasco de luciérnagas'], p: 50, lv: 3, b: 1, fp: [.6, .6], fx: 'luz',
      f: P => { P.c(W2, 0, .2, 0, .25, .4); P.c(GLASS, 0, .66, 0, .17, .5); P.c(GOLD, 0, .93, 0, .18, .05); P.t(MET, 0, 1, 0, .1, .012, PI); for (const [x, y, z] of [[.06, .55, .04], [-.07, .7, -.02], [.02, .82, -.07], [-.04, .5, .06]]) P.l(0xd9ff6b, x, y, z, .035) }
    },
    lampiao: {
      c: 'luz', n: ['Lampião', 'Oil lamp', 'Farol de aceite'], p: 70, lv: 4, b: 1, fp: [.8, .6], fx: 'luz',
      f: P => { P.c(W2, -.2, .9, 0, .06, 1.8); P.b(W2, .05, 1.76, 0, .55, .06, .06); P.c(BLK, .25, 1.66, 0, .01, .18); P.ct(BLK, .25, 1.28, 0, .1, .13, .06); P.l(0xffc96b, .25, 1.42, 0, .09, .12, .09); P.k(BLK, .25, 1.6, 0, .14, .1, 8) }
    },
    cogumeloLuz: {
      c: 'luz', n: ['Cogumelos que brilham', 'Glowing mushrooms', 'Hongos que brillan'], p: 90, lv: 6, b: 2, fp: [1.2, 1.2], fx: 'luz',
      f: P => { for (const [x, z, s, c] of [[0, 0, 1, 0x7ff6ff], [.4, .25, .7, 0xff9be8], [-.35, .3, .6, 0xc7ff7a], [.25, -.35, .5, 0xffe27a]]) { P.c(CRM, x, .22 * s, z, .07 * s, .44 * s); P.l(c, x, .46 * s, z, .26 * s, .13 * s, .26 * s) } }
    },
    estrela: {
      c: 'luz', n: ['Estrela na haste', 'Star on a pole', 'Estrella en un palo'], p: 110, lv: 7, b: 2, fp: [.6, .6], fx: 'luz',
      f: P => { P.c(W2, 0, .7, 0, .05, 1.4); P.st(0xffe27a, 0, 1.7, 0, .38, .12, 1) }
    },
    lua: {
      c: 'luz', n: ['Lua de enfeite', 'Moon decoration', 'Luna decorativa'], p: 160, lv: 9, b: 2, fp: [1, 1], fx: 'luz',
      f: P => { P.c(W2, 0, .7, 0, .05, 1.4); P.c(DST, 0, .05, 0, .3, .1); P.tl(0xfff3b0, 0, 1.75, 0, .32, .14, PI * 1.3, 0, 0, -PI * .15); P.st(0xffffff, .5, 2.2, 0, .1, .04, 1); P.st(0xffffff, -.45, 2.4, 0, .07, .04, 1) }
    },
    // ---------------- Água ----------------
    laguinho: {
      c: 'agua', n: ['Laguinho com vitórias-régias', 'Lily pad pond', 'Estanque con nenúfares'], p: 140, lv: 4, b: 3, fp: [2.4, 2],
      f: P => { P.c(WATER, 0, .04, 0, 1, .06, .8, 24); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; rock(P, Math.cos(a) * 1.02, Math.sin(a) * .82, .7, i % 3 ? STN : DST) } for (const [x, z] of [[-.35, .15], [.3, -.2], [.1, .35]]) P.c(0x4fa845, x, .08, z, .22, .02); P.s(PNK, -.3, .14, .12, .08, .06, .08); P.s(WHT, .32, .13, -.18, .06, .04, .06); const f = P.n(.1, .1, .35, PI); f.s(0x6fbf3a, 0, .06, 0, .1, .07, .12); eyes(f, .12, .06, .04, .02) }
    },
    chafariz: { c: 'agua', n: ['Chafariz', 'Fountain', 'Fuente'], p: 600, lv: 12, b: 5, fp: [2.8, 2.8], old: 1, fx: 'bird' },
    lago: { c: 'agua', n: ['Lago dos patinhos', 'Duck pond', 'Estanque de patitos'], p: 1200, lv: 15, b: 6, fp: [4, 3.4], old: 1, fx: 'bird' },
    ponteEnf: {
      c: 'agua', n: ['Pontezinha de pedra', 'Little stone bridge', 'Puentecito de piedra'], p: 180, lv: 7, b: 3, fp: [3, 1.6],
      f: P => { P.b(WATER, 0, .03, 0, 1, .04, 1.6); for (const s of [-1, 1]) { rock(P, s * .6, -.6, .6); rock(P, s * .62, .55, .7, DST) } for (let i = -3; i <= 3; i++) { const k = i / 3, y = .18 + Math.cos(k * PI / 2) * .38, sl = -Math.sin(k * PI / 2) * .55; const b = P.b(STN, i * .38, y, 0, .4, .12, 1); b.rotation.z = sl * .9; for (const z of [-.45, .45]) if (i % 2 === 0) P.b(DST, i * .38, y + .2, z, .1, .3, .1) } }
    },
    bica: {
      c: 'agua', n: ["Bica d'água", 'Water spout', 'Caño de agua'], p: 100, lv: 5, b: 2, fp: [1.2, 1.2],
      f: P => { P.b(STN, 0, .25, .15, 1, .5, .7); P.b(WATER, 0, .51, .15, .84, .03, .54); P.b(W2, 0, .7, -.42, .28, 1.4, .26); P.b(W1, 0, 1.05, -.15, .1, .1, .5); P.b(STREAM, 0, .78, .07, .06, .5, .06); P.s(LEAF, .45, .55, -.35, .2) }
    },
    cascata: {
      c: 'agua', n: ['Cascatinha', 'Little waterfall', 'Cascadita'], p: 320, lv: 10, b: 4, fp: [2.4, 2.2],
      f: P => { for (const [x, y, z, s, c] of [[-.6, .35, -.6, 1.6, STN], [.6, .35, -.6, 1.5, DST], [0, .8, -.75, 1.4, STN], [-.4, .95, -.7, 1, DST], [.4, 1, -.75, 1.1, STN]]) P.s(c, x, y, z, .45 * s, .4 * s, .4 * s); const w = P.b(STREAM, 0, .7, -.3, .5, 1.1, .08); w.rotation.x = -.25; P.c(WATER, 0, .05, .35, .9, .06, .6, 24); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; if (Math.sin(a) > -.5) rock(P, Math.cos(a) * .95, .35 + Math.sin(a) * .65, .6) } P.s(LEAF, -.85, .2, .2, .25); P.s(LEAF, .9, .2, .15, .22) }
    },
    rodaDagua: {
      c: 'agua', n: ["Roda d'água", 'Water wheel', 'Rueda de agua'], p: 450, lv: 11, b: 4, fp: [2.4, 2],
      f: P => { P.b(STN, 0, .12, 0, 2.2, .24, .9); P.b(WATER, 0, .26, 0, 2.1, .04, .6); for (const z of [-.5, .5]) P.b(W2, 0, .7, z, .15, 1.2, .12); P.c(MET, 0, 1.15, 0, .06, 1.1).rotation.x = PI / 2; const G = P.g('spinz', 0, 1.15, 0, .8); for (const z of [-.3, .3]) G.t(W1, 0, 0, z, .85, .05, PI * 2); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; G.b(W1, Math.cos(a) * .85, Math.sin(a) * .85, 0, .08, .3, .7).rotation.z = a - PI / 2; G.b(W2, Math.cos(a) * .42, Math.sin(a) * .42, 0, .05, .84, .05).rotation.z = a - PI / 2 } }
    },
    barquinho: {
      c: 'agua', n: ['Barquinho no laguinho', 'Toy boat pond', 'Barquito en el estanque'], p: 260, lv: 9, b: 3, fp: [2.4, 2],
      f: P => { P.c(WATER, 0, .04, 0, 1, .06, .8, 24); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; rock(P, Math.cos(a) * 1.02, Math.sin(a) * .82, .7) } const G = P.g('spin', 0, 0, 0, .25); const B = G.n(.45, .1, 0, PI / 2); B.b(W1, 0, .06, 0, .2, .12, .5); B.k(W1, 0, .06, .32, .1, .18, 4).rotation.x = PI / 2; B.c(W2, 0, .35, 0, .015, .5); const s = B.k(WHT, 0, .38, .08, .16, .36, 3); s.scale.z *= .2 }
    },
    // ---------------- Bichos ----------------
    patinhos: {
      c: 'bichos', n: ['Família de patinhos', 'Duckling family', 'Familia de patitos'], p: 80, lv: 3, b: 2, fp: [1.8, 1],
      f: P => { bird(P, { x: .45, z: 0, ry: -PI / 2, s: 1, c: WHT, bk: ORG, lg: .05, an: 'bob', sp: 2 }); for (let i = 0; i < 3; i++) bird(P, { x: -.05 - i * .35, z: (i % 2 ? .08 : -.08), ry: -PI / 2, s: .55, c: 0xffe066, bk: ORG, lg: .04, an: 'bob', sp: 2.6, ph: i }) }
    },
    galinha: {
      c: 'bichos', n: ['Galinha com pintinhos', 'Hen and chicks', 'Gallina con pollitos'], p: 70, lv: 2, b: 2, fp: [1.4, 1],
      f: P => { bird(P, { x: -.1, z: 0, ry: PI / 2.5, s: 1.2, c: 0xb8743a, w: 0x8a5a33, bk: YEL, cr: 0xe3262f, lg: .14, lc: YEL, an: 'peck', sp: 1 }); for (let i = 0; i < 3; i++) bird(P, { x: .3 + i * .18, z: -.25 + i * .25, ry: -PI / 2 + i, s: .45, c: 0xffe066, bk: ORG, lg: .06, an: 'peck', sp: 1.3, ph: i * 2 }) }
    },
    gato: {
      c: 'bichos', n: ['Gato dormindo', 'Sleeping cat', 'Gato durmiendo'], p: 50, lv: 2, b: 1, fp: [1, .9],
      f: P => { P.c(0x9fd3ff, 0, .06, 0, .45, .12, .38); const G = P.g('breathe', 0, .12, 0, 1); G.s(ORG, 0, .16, 0, .3, .17, .24); G.s(ORG, .24, .17, .1, .15, .13, .14); for (const z of [.02, .18]) { const e = G.k(ORG, .28, .3, z, .05, .1, 4); e.rotation.x = z > .1 ? .3 : -.3 } G.t(ORG, 0, .08, 0, .28, .05, PI * 1.1, PI / 2, 0, PI * .55); for (const x of [-.1, .08]) G.s(0xd9771f, x, .3, 0, .05, .02, .2); for (const z of [.06, .14]) G.b(BLK, .37, .2, z, .015, .01, .04) }
    },
    casinha: { c: 'bichos', n: ['Casinha de passarinho', 'Birdhouse', 'Casita de pájaros'], p: 90, lv: 3, b: 2, fp: [.8, .8], old: 1, fx: 'bird' },
    cachorro: {
      c: 'bichos', n: ['Cachorro e a casinha dele', 'Dog and doghouse', 'Perro y su casita'], p: 150, lv: 5, b: 2, fp: [1.8, 2],
      f: P => { const H = P.n(0, 0, -.45); house(H, RED, BLU, 1.1, .8, 1); H.s(BLK, 0, .35, .5, .25, .3, .02); H.b(WHT, 0, .95, .52, .5, .14, .02); quad(P, { x: .1, z: .55, ry: .3, s: .85, c: 0xd9a066, b: 0xf5e6d3, e: 'cai', ec: 0x8a5a33, wag: 1 }); P.ct(BLU, -.55, .06, .6, .14, .11, .1); P.s(0xd9a066, -.55, .1, .6, .1, .02, .1) }
    },
    coelho: {
      c: 'bichos', n: ['Coelhinhos', 'Bunnies', 'Conejitos'], p: 60, lv: 3, b: 1, fp: [1.1, 1],
      f: P => { bunny(P, { x: -.22, z: 0, ry: .3, s: 1, c: WHT }); bunny(P, { x: .3, z: .1, ry: -.4, s: .8, c: 0xc9a27a }); P.c(ORG, .1, .05, .4, .04, .18).rotation.z = PI / 2; P.s(GRN, -.02, .05, .4, .05, .03, .05) }
    },
    tartaruga: {
      c: 'bichos', n: ['Jabuti', 'Tortoise', 'Tortuga'], p: 60, lv: 4, b: 1, fp: [1, 1],
      f: P => { P.s(0x6b4a2b, 0, .2, 0, .4, .25, .46); for (const [x, z] of [[0, 0], [.2, .2], [-.2, .2], [.2, -.2], [-.2, -.2], [0, .32], [0, -.32]]) P.s(0xb08a4a, x, .26 + (x || z ? 0 : .12), z, .12, .1, .12); P.s(0x5a5a4a, 0, .16, .52, .13, .11, .15); P.s(0xe3532f, 0, .22, .6, .05); eyes(P, .22, .62, .06, .025); for (const sx of [-1, 1]) for (const sz of [-1, 1]) { P.s(0x5a5a4a, sx * .3, .07, sz * .3, .09, .07, .09); P.s(0xe3532f, sx * .33, .1, sz * .33, .03) } }
    },
    porquinho: {
      c: 'bichos', n: ['Porquinho', 'Piglet', 'Cerdito'], p: 80, lv: 4, b: 1, fp: [1.2, .9],
      f: P => { quad(P, { ry: PI / 2, s: .85, c: 0xffb3c8, n: 0xff8fb1, e: 'cai', t: 'enr', leg: .2 }); P.s(0x8a5a33, -.4, .02, .3, .25, .03, .2) }
    },
    ovelha: {
      c: 'bichos', n: ['Ovelhinha', 'Little sheep', 'Ovejita'], p: 90, lv: 5, b: 2, fp: [1.2, .9],
      f: P => { const Q = quad(P, { ry: PI / 2, s: .9, c: 0xf6f4ea, h: 0x3b3b3b, lc: 0x3b3b3b, n: 0x3b3b3b, ec: 0x3b3b3b, t: 'fofo', leg: .26 }); for (let i = 0; i < 9; i++) Q.s(WHT, Math.cos(i * 2.4) * .22, .5 + (i % 3) * .07, Math.sin(i * 2.4) * .3 - .02, .16); Q.s(WHT, 0, .82, .42, .14, .1, .12) }
    },
    sapo: {
      c: 'bichos', n: ['Sapinho na pedra', 'Frog on a rock', 'Ranita en la piedra'], p: 40, lv: 2, b: 1, fp: [.9, .9],
      f: P => { P.s(STN, 0, .15, 0, .4, .25, .36); const G = P.g('bob', 0, .34, 0, 3); G.s(0x6fbf3a, 0, .1, 0, .18, .14, .2); for (const sx of [-1, 1]) { G.s(0x6fbf3a, sx * .09, .22, .1, .06); G.s(BLK, sx * .09, .25, .14, .025); G.s(0x5aa52f, sx * .16, .02, .05, .08, .04, .14) } G.b(0x3b7a2a, 0, .13, .19, .12, .015, .01) }
    },
    // ---------------- Abelhas ----------------
    hotel: {
      c: 'abelhas', n: ['Hotel de abelhas solitárias', 'Solitary bee hotel', 'Hotel de abejas solitarias'], p: 180, lv: 4, b: 2, fp: [1, 1], fx: 'hotel',
      f: P => { P.c(W2, 0, .5, -.05, .07, 1); P.b(W1, 0, 1.3, 0, .8, .8, .4); P.b(W3, 0, 1.3, .02, .7, .7, .38); const r = P.k(RED, 0, 1.88, 0, .62, .36, 4); r.rotation.y = PI / 4; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const t = P.c((i + j) % 2 ? 0xe0c088 : 0xd2a868, -.24 + i * .16, 1.06 + j * .16, .1, .07, .2); t.rotation.x = PI / 2; P.s(BLK, -.24 + i * .16, 1.06 + j * .16, .2, .035, .035, .01) } }
    },
    placa: {
      c: 'abelhas', n: ['Placa educativa', 'Fact sign', 'Cartel educativo'], p: 30, lv: 1, b: 1, fp: [1, .5], fx: 'fact',
      f: P => { for (const x of [-.35, .35]) P.c(W2, x, .5, 0, .05, 1); P.b(W1, 0, .9, .03, .95, .55, .06); P.b(CRM, 0, .9, .07, .85, .45, .01); P.c(YEL, -.22, .92, .08, .13, .01, .13, 6).rotation.x = PI / 2; for (let i = 0; i < 3; i++) P.b(0x8a7a6a, .15, 1.02 - i * .1, .08, .4, .03, .005) }
    },
    estatua: { c: 'abelhas', n: ['Estátua de abelha', 'Bee statue', 'Estatua de abeja'], p: 400, lv: 10, b: 4, fp: [1.4, 1.4], old: 1 },
    torre: { c: 'abelhas', n: ['Torre de favo', 'Honeycomb tower', 'Torre de panal'], p: 2500, lv: 20, b: 7, fp: [2.2, 2.2], old: 1 },
    observacao: {
      c: 'abelhas', n: ['Caixa de observação', 'Observation hive', 'Colmena de observación'], p: 260, lv: 8, b: 3, fp: [1.4, 1],
      f: P => { for (const x of [-.45, .45]) P.b(W2, x, .4, 0, .08, .8, .08); P.b(W1, 0, 1.2, 0, 1.2, .9, .3); P.b(0xf5a800, 0, 1.2, 0, 1.05, .75, .26); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) P.c(i % 2 === j % 2 ? 0xffc93c : 0xe89a10, -.42 + i * .17, .95 + j * .17 + (i % 2) * .08, .13, .08, .02, .08, 6).rotation.x = PI / 2; for (const [x, y] of [[-.2, 1.3], [.25, 1.1], [.05, 1.45], [.35, 1.4]]) P.s(BLK, x, y, .16, .04, .03, .02); P.b(W1, 0, 1.7, 0, 1.3, .1, .4) }
    },
    abelhona: {
      c: 'abelhas', n: ['Abelhona de pelúcia', 'Big plush bee', 'Abejota de peluche'], p: 150, lv: 6, b: 2, fp: [1.4, 1.4],
      f: P => { P.s(0x7fd36a, 0, .1, 0, .65, .18, .65); const G = P.g('bob', 0, .75, 0, 1); bee(G, 0, 0, 0, .9); for (const sx of [-1, 1]) { const w = G.s(WHT, sx * .45, .45, -.1, .35, .12, .22); w.rotation.z = sx * .5; const a = G.c(BLK, sx * .12, .55, .6, .02, .3); a.rotation.x = .5; G.s(BLK, sx * .12, .68, .7, .05) } G.t(BLK, 0, .02, .82, .1, .02, PI, 0, 0, PI) }
    },
    bancoFavo: {
      c: 'abelhas', n: ['Banco de favo', 'Honeycomb bench', 'Banco de panal'], p: 120, lv: 5, b: 2, fp: [2, 1], seat: [[-.4, .05, 0], [.4, .05, 0]],
      f: P => { for (const x of [-.6, 0, .6]) { const h = P.c(x ? 0xffc93c : 0xf5a800, x, .25, 0, .36, .5, .36, 6); h.rotation.y = PI / 6 } P.b(W1, 0, .52, 0, 1.8, .06, .55); for (let i = 0; i < 3; i++) { const h = P.c(0xffd23f, -.55 + i * .55, .95, -.25, .3, .12, .3, 6); h.rotation.x = PI / 2; h.rotation.y = PI / 6 } }
    },
    troncoNinho: {
      c: 'abelhas', n: ['Tronco-ninho de nativas', 'Native bee log nest', 'Tronco nido de nativas'], p: 220, lv: 9, b: 2, fp: [1.2, 1], fx: 'hotel',
      f: P => { for (const x of [-.4, .4]) { P.c(W2, x, .3, 0, .06, .6); for (const s of [-1, 1]) { const f = P.c(W2, x, .66, s * .08, .03, .2); f.rotation.x = s * .5 } } const l = P.c(0x8a6a4a, 0, .86, 0, .28, 1.1); l.rotation.z = PI / 2; for (const x of [-.55, .55]) P.c(0xe0c088, x, .86, 0, .27, .01).rotation.z = PI / 2; P.ct(0xd8b860, 0, .86, .3, .05, .07, .14).rotation.x = PI / 2; P.s(BLK, 0, .86, .37, .03); for (const [x, y] of [[.1, .95], [-.12, 1], [.05, 1.08]]) P.s(BLK, x, y, .33, .025) }
    },
    // ---------------- Gigantes ----------------
    roda: { c: 'gigante', n: ['Roda-gigante', 'Ferris wheel', 'Noria'], p: 15000, lv: 26, b: 12, fp: [3.2, 4.2], old: 1 },
    castelo: { c: 'gigante', n: ['Castelo de Mel', 'Honey Castle', 'Castillo de Miel'], p: 15000, lv: 28, b: 12, fp: [4.4, 3.2], old: 1 },
    farol: { c: 'gigante', n: ['Farol', 'Lighthouse', 'Faro'], p: 12000, lv: 24, b: 10, fp: [2.2, 2.2], old: 1, fx: 'luz' },
    balao: { c: 'gigante', n: ['Balão de ar quente', 'Hot air balloon', 'Globo aerostático'], p: 3000, lv: 18, b: 6, fp: [2.4, 2.4], old: 1 },
    moinho: { c: 'gigante', n: ['Moinho de vento', 'Windmill', 'Molino de viento'], p: 2500, lv: 16, b: 6, fp: [2, 2], old: 1 },
    casaArv: { c: 'gigante', n: ['Casa na árvore', 'Treehouse', 'Casa del árbol'], p: 5000, lv: 22, b: 8, fp: [2.6, 2.6], old: 1 },
    trofeu: { c: 'gigante', n: ['Troféu gigante', 'Giant trophy', 'Trofeo gigante'], p: 8000, lv: 25, b: 8, fp: [2.2, 2], old: 1 },
    arcoiris: { c: 'gigante', n: ['Arco-íris', 'Rainbow', 'Arcoíris'], p: 4000, lv: 20, b: 7, fp: [5.4, 1], old: 1, sc: .62 },
    // ---------------- Festas do ano ----------------
    arvoreNatal: {
      c: 'festa', fes: 'natal', n: ['Árvore de Natal', 'Christmas tree', 'Árbol de Navidad'], p: 200, lv: 2, b: 4, fp: [1.8, 1.8], fx: 'luz',
      f: P => { P.c(W2, 0, .2, 0, .12, .4); P.k(0x2f8a3a, 0, .8, 0, .85, 1, 12); P.k(0x3a9a44, 0, 1.4, 0, .65, .85, 12); P.k(0x46a84f, 0, 1.95, 0, .45, .7, 12); P.st(0xffe27a, 0, 2.45, 0, .22, .08, 1); [[.5, .6, .3, RED], [-.45, .65, .35, BLU], [.1, .7, .7, YEL], [.35, 1.2, -.3, PUR], [-.3, 1.25, .35, RED], [.15, 1.75, .3, BLU], [-.25, 1.8, -.15, YEL], [.55, .62, -.4, YEL]].forEach(([x, y, z, c]) => P.l(c, x, y, z, .07)); for (const [x, z, c] of [[.6, .5, RED], [-.55, .55, BLU]]) { P.b(c, x, .15, z, .3, .3, .3); P.b(YEL, x, .15, z, .32, .3, .06); P.b(YEL, x, .15, z, .06, .3, .32) } }
    },
    presentes: {
      c: 'festa', fes: 'natal', n: ['Pilha de presentes', 'Pile of presents', 'Montón de regalos'], p: 60, lv: 1, b: 2, fp: [1.2, 1.2],
      f: P => { for (const [x, y, z, s, c, r] of [[-.2, .2, 0, .4, RED, YEL], [.25, .15, .1, .3, BLU, WHT], [0, .5, 0, .26, LGR, RED], [.2, .1, -.3, .2, PUR, YEL]]) { P.b(c, x, y, z, s, s, s); P.b(r, x, y, z, s + .02, s, .05); P.b(r, x, y, z, .05, s, s + .02); P.s(r, x, y + s / 2 + .03, z, .06, .04, .06) } }
    },
    noel: {
      c: 'festa', fes: 'natal', n: ['Abelha Noel', 'Santa bee', 'Abeja Noel'], p: 150, lv: 3, b: 3, fp: [1.2, 1.2],
      f: P => { P.c(WHT, 0, .05, 0, .5, .1); const B = bee(P, 0, .6, 0, .8); B.k(RED, 0, .55, .45, .25, .45, 12).rotation.x = -.4; B.t(WHT, 0, .38, .45, .25, .06, PI * 2, PI / 2 - .4); B.s(WHT, 0, .72, .3, .08); for (const sx of [-1, 1]) { const w = B.s(WHT, sx * .45, .45, -.1, .3, .1, .2); w.rotation.z = sx * .5 } B.s(RED, .55, -.2, .3, .2, .2, .2); B.t(YEL, .55, -.05, .3, .1, .02, PI) }
    },
    pisca: {
      c: 'festa', fes: 'natal', n: ['Arco de pisca-pisca', 'Christmas light arch', 'Arco de lucecitas'], p: 120, lv: 4, b: 2, fp: [2.4, .6], fx: 'luz',
      f: P => { P.t(0x2f8a3a, 0, 0, 0, 1.1, .1, PI); for (let i = 0; i <= 10; i++) { const a = i / 10 * PI; P.l([RED, YEL, 0x8be37a, BLU][i % 4], Math.cos(a) * 1.1, Math.sin(a) * 1.1, .1, .07) } P.s(RED, 0, 1.12, .12, .16, .1, .06) }
    },
    fogueira: {
      c: 'festa', fes: 'junina', n: ['Fogueira de São João', 'June bonfire', 'Fogata de San Juan'], p: 120, lv: 2, b: 3, fp: [1.6, 1.6], fx: 'luz',
      f: P => { for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; rock(P, Math.cos(a) * .62, Math.sin(a) * .62, .7) } for (let i = 0; i < 4; i++) { const l = P.c(W2, 0, .35, 0, .07, 1); l.rotation.z = .55; l.rotation.y = i * PI / 4; l.position.set(Math.cos(i * PI / 2 + PI / 4) * .12, .35, Math.sin(i * PI / 2 + PI / 4) * .12) } const G = P.g('flick', 0, .3, 0, 1); G.l(0xff7a1f, 0, .2, 0, .3, .42, .3); G.l(0xffd23f, 0, .32, 0, .17, .3, .17) }
    },
    bandeirinhas: {
      c: 'festa', fes: 'junina', n: ['Varal de bandeirinhas', 'Little flags', 'Banderines'], p: 60, lv: 1, b: 2, fp: [3.2, .6],
      f: P => { for (const x of [-1.45, 1.45]) P.c(W2, x, .9, 0, .05, 1.8); rope(P, 0xe8d2a0, -1.45, 1.45, 1.75, .3); hang(P, -1.3, 1.3, 1.7, .29, 9, (x, y, i) => { const f = P.k([RED, YEL, BLU, LGR, PNK, ORG][i % 6], x, y - .12, 0, .13, .22, 3); f.rotation.x = PI; f.scale.z *= .15 }) }
    },
    pescaria: {
      c: 'festa', fes: 'junina', n: ['Barraca de pescaria', 'Fishing game booth', 'Puesto de pesca'], p: 180, lv: 3, b: 3, fp: [2.4, 1.8],
      f: P => { for (const x of [-1, 1]) for (const z of [-.7, .7]) P.c(W2, x, .9, z, .05, 1.8); for (let i = 0; i < 5; i++) P.b(i % 2 ? WHT : RED, -.9 + i * .45, 1.85, 0, .45, .08, 1.6); P.b(W1, 0, .3, .3, 1.8, .6, .7); P.b(WATER, 0, .61, .3, 1.6, .02, .55); for (const [x, c] of [[-.5, ORG], [0, PNK], [.45, YEL]]) { P.s(c, x, .64, .3, .1, .04, .16); P.k(c, x, .64, .14, .07, .08, 3).rotation.x = PI / 2 } const v = P.c(W2, .5, 1.1, .5, .015, 1); v.rotation.z = .6; P.b(YEL, 0, 1.55, .7, 1, .3, .04) }
    },
    balaoPapel: {
      c: 'festa', fes: 'junina', n: ['Balão de papel', 'Paper lantern', 'Farolito de papel'], p: 50, lv: 1, b: 1, fp: [.8, .8], fx: 'luz',
      f: P => { P.c(W2, 0, .9, 0, .04, 1.8); P.b(W2, .2, 1.78, 0, .45, .04, .04); const G = P.g('sway', .38, 1.75, 0, 1); for (let i = 0; i < 6; i++) { const s = G.s([RED, YEL, BLU, LGR, PNK, ORG][i], 0, -.38, 0, .2, .3, .05); s.rotation.y = i * PI / 6 } G.l(0xffe08a, 0, -.38, 0, .12) }
    },
    ovos: {
      c: 'festa', fes: 'pascoa', n: ['Ovos de Páscoa', 'Easter eggs', 'Huevos de Pascua'], p: 50, lv: 1, b: 2, fp: [1, 1],
      f: P => { P.s(LEAF, 0, .05, 0, .45, .08, .45); for (const [x, z, c, s] of [[-.2, .1, PNK, 1], [.2, .05, BLU, .9], [0, -.25, YEL, 1.1], [.25, -.25, PUR, .8], [-.25, -.2, LGR, .9]]) { P.s(c, x, .17 * s, z, .11 * s, .16 * s, .11 * s); P.s(WHT, x, .2 * s, z, .115 * s, .03 * s, .115 * s) } }
    },
    coelhoP: {
      c: 'festa', fes: 'pascoa', n: ['Coelho da Páscoa', 'Easter bunny', 'Conejo de Pascua'], p: 120, lv: 2, b: 3, fp: [1, 1],
      f: P => { const B = bunny(P, { s: 1.6, c: 0xf6f4ea }); B.b(RED, 0, .45, .24, .18, .03, .03); P.s(PUR, .15, .32, .58, .1, .14, .1); P.s(YEL, .15, .34, .58, .105, .03, .105) }
    },
    cesta: {
      c: 'festa', fes: 'pascoa', n: ['Cesta de ovos', 'Egg basket', 'Cesta de huevos'], p: 80, lv: 2, b: 2, fp: [1, 1],
      f: P => { P.ct(W1, 0, .2, 0, .4, .3, .4); P.t(W2, 0, .4, 0, .4, .04, PI); for (const [x, z, c] of [[-.15, .05, PNK], [.15, .05, BLU], [0, -.15, YEL], [.05, .18, LGR]]) P.s(c, x, .45, z, .1, .14, .1); P.s(LEAF, 0, .4, 0, .36, .04, .36) }
    },
    bolo: {
      c: 'festa', fes: 'abelhas', n: ['Bolo de mel gigante', 'Giant honey cake', 'Pastel de miel gigante'], p: 150, lv: 2, b: 3, fp: [1.4, 1.4], fx: 'luz',
      f: P => { P.c(WHT, 0, .05, 0, .65, .1); P.c(0xe8b86a, 0, .3, 0, .55, .4); P.c(0xf5d08a, 0, .7, 0, .4, .4); P.c(0xf0c060, 0, .95, 0, .41, .08); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.s(0xf5a800, Math.cos(a) * .54, .42, Math.sin(a) * .54, .06, .12, .06) } P.c(WHT, 0, 1.1, 0, .03, .22); P.l(0xffc96b, 0, 1.25, 0, .04, .07, .04); bee(P, .25, 1.05, .1, .2) }
    },
    bandeiraAb: {
      c: 'festa', fes: 'abelhas', n: ['Bandeira das abelhas', 'Bee flag', 'Bandera de las abejas'], p: 60, lv: 1, b: 1, fp: [.6, .6],
      f: P => { P.c(MET, 0, 1, 0, .04, 2); P.s(GOLD, 0, 2.03, 0, .06); const G = P.g('sway', 0, 1.75, 0, 1.5); for (let i = 0; i < 4; i++) G.b(i % 2 ? BLK : YEL, .38, 0, 0, .7, .1, .02).position.y = -.15 + i * .1 }
    },
    florGigante: {
      c: 'festa', fes: 'abelhas', n: ['Girassol gigante', 'Giant sunflower', 'Girasol gigante'], p: 200, lv: 3, b: 3, fp: [1.2, 1.2],
      f: P => { P.c(GRN, 0, 1.1, 0, .07, 2.2); for (const s of [-1, 1]) { const l = P.s(GRN, s * .3, .9 + s * .15, 0, .3, .06, .14); l.rotation.z = s * .4 } const H = P.n(0, 2.25, .05); H.o.rotation.x = -.35; H.c(0x6b4226, 0, 0, 0, .3, .1).rotation.x = PI / 2; for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, p = H.s(YEL, Math.cos(a) * .42, Math.sin(a) * .42, 0, .18, .08, .04); p.rotation.z = a } bee(P, .4, 2.4, .2, .2) }
    },
    pipa: {
      c: 'festa', fes: 'criancas', n: ['Pipa no alto', 'Kite', 'Cometa'], p: 60, lv: 1, b: 1, fp: [.8, .8],
      f: P => { P.c(W2, 0, 1.1, 0, .04, 2.2); const G = P.g('sway', 0, 2.2, 0, .8); const k = G.b(RED, 0, .55, 0, .5, .5, .02); k.rotation.z = PI / 4; G.b(YEL, 0, .55, .012, .7, .04, .005); G.b(YEL, 0, .55, .012, .04, .7, .005); for (let i = 0; i < 5; i++) G.b([BLU, YEL, LGR, PNK, ORG][i], 0, .1 - i * .14, 0, .08, .04, .01).rotation.z = i % 2 ? .4 : -.4; G.c(0xe8d2a0, 0, .12, 0, .005, .2) }
    },
    catavento: {
      c: 'festa', fes: 'criancas', n: ['Cata-vento', 'Pinwheel', 'Molinillo'], p: 40, lv: 1, b: 1, fp: [.6, .6],
      f: P => { P.c(W1, 0, .6, 0, .03, 1.2); const G = P.g('spinz', 0, 1.2, .05, 2.5); for (let i = 0; i < 4; i++) { const b = G.k([RED, YEL, BLU, LGR][i], 0, 0, 0, .14, .34, 3); b.rotation.z = i * PI / 2; b.position.set(Math.cos(i * PI / 2 + PI / 4) * .12, Math.sin(i * PI / 2 + PI / 4) * .12, 0); b.scale.z *= .15 } G.s(WHT, 0, 0, .03, .05) }
    },
    bolhas: {
      c: 'festa', fes: 'criancas', n: ['Máquina de bolhas', 'Bubble machine', 'Máquina de burbujas'], p: 120, lv: 2, b: 2, fp: [1, 1],
      f: P => { P.b(BLU, 0, .25, 0, .6, .5, .5); P.c(YEL, 0, .25, .26, .18, .04).rotation.x = PI / 2; P.b(WHT, 0, .52, 0, .5, .04, .4); const G = P.g('float', 0, 1.2, 0, 1); for (const [x, y, z, r] of [[0, .1, .3, .14], [.3, .4, .5, .1], [-.25, .6, .2, .12], [.1, .9, .6, .08], [-.1, -.2, .45, .09]]) G.s({ c: 0xbfe9ff, o: { transparent: true, opacity: .45 } }, x, y, z, r) }
    },
    // Ano Novo
    relogioAno: {
      c: 'festa', fes: 'ano', n: ['Relógio da virada', 'Midnight clock', 'Reloj de Año Nuevo'], p: 150, lv: 2, b: 3, fp: [1.4, 1],
      f: P => { P.b(BLU, 0, .15, 0, 1.1, .3, .7); P.b(WHT, 0, .75, 0, .45, .95, .4); const F = P.n(0, 1.65, 0); F.c(GOLD, 0, 0, 0, .62, .3).rotation.x = PI / 2; F.c(WHT, 0, 0, .1, .52, .16).rotation.x = PI / 2; for (let i = 0; i < 12; i++) { const a = i * PI / 6; F.s(BLK, Math.sin(a) * .42, Math.cos(a) * .42, .19, i % 3 ? .025 : .045, i % 3 ? .025 : .045, .02) } F.b(BLK, 0, .12, .2, .05, .26, .02); F.b(RED, -.03, .15, .22, .035, .34, .02).rotation.z = .12; F.s(RED, 0, 0, .23, .05); P.st(YEL, 0, 2.42, -.04, .2, .08); for (const x of [-.4, .4]) P.st(YEL, x, .32, .3, .1, .05) }
    },
    fogosAno: {
      c: 'festa', fes: 'ano', n: ['Fogos sem barulho', 'Silent fireworks', 'Fuegos sin ruido'], p: 120, lv: 2, b: 3, fp: [1.4, 1.4], fx: 'luz',
      f: P => { P.c(W2, 0, .08, 0, .45, .16); [[-.18, .1, RED], [.18, .1, BLU], [0, -.18, PUR]].forEach(([x, z, c]) => { P.c(c, x, .38, z, .09, .5); P.c(YEL, x, .5, z, .095, .06) }); [[0, 2.3, 0, .5, YEL, PNK], [-.45, 1.65, .15, .34, BLU, WHT], [.48, 1.8, -.1, .36, LGR, ORG]].forEach(([x, y, z, r, c, c2], j) => { const G = P.g('spinz', x, y, z, j % 2 ? -.35 : .35, j); G.l(WHT, 0, 0, 0, .06); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; for (const [q, w] of [[.5, .035], [.78, .045], [1, .06]]) G.l(i % 2 ? c : c2, Math.cos(a) * r * q, Math.sin(a) * r * q, 0, w) } }) }
    },
    arcoEstrelas: {
      c: 'festa', fes: 'ano', n: ['Arco de estrelas', 'Star arch', 'Arco de estrellas'], p: 180, lv: 4, b: 3, fp: [2.8, .8], fx: 'luz',
      f: P => { P.t(WHT, 0, .3, 0, 1.2, .08, PI); for (const x of [-1.2, 1.2]) { P.c(WHT, x, .16, 0, .09, .32); P.c(BLU, x, .06, 0, .22, .12) } for (let i = 0; i <= 8; i++) { const a = i / 8 * PI; P.st(i % 2 ? WHT : YEL, Math.cos(a) * 1.2, .3 + Math.sin(a) * 1.2, .06, i === 4 ? .28 : .15, .06, 1) } }
    },
    // Carnaval
    mascara: {
      c: 'festa', fes: 'carnaval', n: ['Máscara de Carnaval', 'Carnival mask', 'Máscara de Carnaval'], p: 60, lv: 1, b: 2, fp: [1.4, .8],
      f: P => { P.c(W1, 0, .5, 0, .05, 1); P.c(PUR, 0, .05, 0, .35, .1); for (const s of [-1, 1]) { const m = P.s(PUR, s * .3, 1.15, 0, .36, .25, .08); m.rotation.z = s * .25; P.s(BLK, s * .28, 1.15, .07, .15, .1, .04).rotation.z = s * .25; P.s(YEL, s * .6, 1.3, .03, .07) } P.s(GOLD, 0, 1.22, .09, .07); [[-.44, PNK, .5], [-.22, YEL, .2], [0, LGR, 0], [.22, BLU, -.2], [.44, ORG, -.5]].forEach(([x, c, z]) => { const f = P.s(c, x, 1.62 - Math.abs(x) * .3, -.03, .1, .38, .04); f.rotation.z = z }) }
    },
    tambores: {
      c: 'festa', fes: 'carnaval', n: ['Tambores do bloco', 'Parade drums', 'Tambores de la comparsa'], p: 80, lv: 1, b: 2, fp: [1.6, 1.2],
      f: P => { [[-.4, 0, .34, .6, RED, YEL], [.38, -.12, .28, .8, BLU, WHT], [.12, .36, .2, .34, LGR, PNK]].forEach(([x, z, r, h, c, c2]) => { P.c(c, x, h / 2, z, r, h); P.c(WHT, x, h + .01, z, r * .97, .04); for (const y of [.05, h - .03]) P.t(c2, x, y, z, r, .035, PI * 2, PI / 2); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, o = P.c(c2, x + Math.cos(a) * r, h / 2, z + Math.sin(a) * r, .018, h * .9); o.rotation.y = -a; o.rotation.x = i % 2 ? .3 : -.3 } }); for (const s of [-1, 1]) { const b = P.c(W1, -.4 + s * .1, .66, .02, .022, .5); b.rotation.set(PI / 2, 0, s * .5); P.s(WHT, -.4 + s * .22, .66, .24, .05) } }
    },
    carroAleg: {
      c: 'festa', fes: 'carnaval', n: ['Carro alegórico da abelha', 'Bee parade float', 'Carroza de la abeja'], p: 220, lv: 4, b: 4, fp: [2.4, 1.6], fx: 'luz',
      f: P => { P.b(PUR, 0, .45, 0, 2.1, .4, 1.2); P.b(YEL, 0, .68, 0, 2.2, .08, 1.3); for (const x of [-.7, .7]) for (const z of [-.55, .55]) { P.c(BLK, x, .22, z, .22, .14).rotation.x = PI / 2; P.c(YEL, x, .22, z, .1, .16).rotation.x = PI / 2 } for (let i = 0; i < 9; i++) for (const z of [-.67, .67]) P.l([PNK, YEL, BLU, LGR][i % 4], -.96 + i * .24, .68, z, .05); P.c(PNK, -.1, .85, 0, .5, .28); P.c(BLU, -.1, 1.05, 0, .36, .16); const G = P.g('bob', -.1, 1.48, 0, 1.2), B = bee(G, 0, 0, 0, .65); B.o.rotation.y = PI / 2; B.ct(GOLD, 0, .4, .5, .26, .2, .2); for (const x of [-.95, .95]) for (const z of [-.5, .5]) { P.c(WHT, x, 1, z, .025, .6); P.s([PNK, LGR][(x > 0) * 1], x, 1.38, z, .13, .16, .13) } }
    },
    // Mês do Folclore (o Dia do Folclore é 22 de agosto)
    saci: {
      c: 'festa', fes: 'folclore', n: ['Redemoinho do Saci', "Saci's whirlwind", 'Remolino del Saci'], p: 100, lv: 1, b: 2, fp: [1.2, 1.2],
      f: P => { P.s(SAND, 0, .03, 0, .5, .05, .5); const G = P.g('spin', 0, 0, 0, 3.2); for (let i = 0; i < 6; i++) G.t({ c: i % 2 ? 0xe6d3a8 : 0xcdb488, o: { transparent: true, opacity: .85 } }, Math.cos(i) * .05, .14 + i * .21, Math.sin(i) * .05, .14 + i * .075, .06, PI * 1.7, PI / 2, 0, i * 1.1); for (const [x, y, z] of [[.35, .6, .1], [-.42, .95, -.1], [.1, .4, -.35], [-.2, 1.2, .42]]) G.s(LEAF, x, y, z, .09, .025, .05); const H = P.g('float', 0, 1.62, 0, 1.2); H.k(RED, 0, .16, 0, .27, .5, 12); H.t(0xd9453a, 0, -.07, 0, .25, .06, PI * 2, PI / 2); H.s(RED, .1, .4, 0, .14, .1, .1) }
    },
    boitata: {
      c: 'festa', fes: 'folclore', n: ['Boitatá, a cobra de luz', 'Boitatá, the glowing snake', 'Boitatá, la serpiente de luz'], p: 180, lv: 3, b: 3, fp: [2.2, 1.4], fx: 'luz',
      f: P => { P.s(LEAF, 0, .03, 0, 1, .05, .6); for (let i = 0; i < 15; i++) { const k = i / 14, r = .1 + .12 * Math.sin(Math.min(1, k * 1.3) * PI / 2); P.l([0xff7a1f, YEL, 0xff9a1f][i % 3], -.95 + k * 1.6, .18 + Math.max(0, k - .7) * 2, Math.sin(k * 9) * .32 * (1 - k * .5), r) } const H = P.g('sway', .68, .78, .1, .8); H.s(0xff7a1f, .05, .12, .05, .26, .22, .28); for (const s of [-1, 1]) { H.l(WHT, .05 + s * .13, .22, .26, .08); H.s(BLK, .05 + s * .13, .22, .33, .035) } H.t(BLK, .05, .08, .31, .08, .015, PI, 0, 0, PI); for (const [x, h] of [[-.1, .2], [.05, .3], [.2, .2]]) H.l(YEL, x, .34, 0, .06, h * .6, .06) }
    },
    iara: {
      c: 'festa', fes: 'folclore', n: ['Lagoa da Iara', "Iara's pond", 'Laguna de la Iara'], p: 200, lv: 4, b: 4, fp: [2.4, 2],
      f: P => { P.s(WATER, 0, .03, 0, 1.05, .05, .85); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; rock(P, Math.cos(a) * 1.05, Math.sin(a) * .85, .55, i % 2 ? STN : DST) } rock(P, -.4, -.3, 1.3); const G = P.g('sway', .2, .04, .05, 1); G.ct(0x2fb68a, 0, .3, 0, .1, .22, .6); for (let i = 0; i < 3; i++) G.t(0x6fe0b8, 0, .14 + i * .16, 0, .2 - i * .035, .018, PI * 2, PI / 2); for (const s of [-1, 1]) { const f = G.s(0x4fd0a4, s * .19, .72, 0, .13, .26, .05); f.rotation.z = -s * .8 } for (const [x, z, c] of [[-.62, .3, PNK], [.7, .3, WHT]]) { P.c(GRN, x, .07, z, .17, .02); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; P.s(c, x + Math.cos(a) * .07, .13, z + Math.sin(a) * .07, .05, .07, .05) } P.s(YEL, x, .15, z, .035) } P.b(YEL, -.4, .42, -.28, .2, .05, .08) }
    },
    // Festa da Primavera (o Dia da Árvore é 21 de setembro)
    mudaArvore: {
      c: 'festa', fes: 'primavera', n: ['Muda do Dia da Árvore', 'Arbor Day sapling', 'Arbolito del Día del Árbol'], p: 60, lv: 1, b: 2, fp: [1, 1],
      f: P => { P.s(W3, 0, .06, 0, .42, .1, .42); P.c(W2, 0, .45, 0, .04, .8); for (const [x, y, z, r] of [[0, 1, 0, .28], [-.18, .8, .05, .19], [.18, .84, -.04, .2]]) P.s(LEAF, x, y, z, r); P.c(W1, .3, .5, 0, .03, 1); P.b(RED, .15, .55, 0, .34, .05, .05); P.b(W1, -.3, .3, .3, .36, .24, .04); P.c(W2, -.3, .12, .28, .025, .26); P.s(LGR, -.3, .3, .33, .06, .08, .02) }
    },
    carrinhoFlor: {
      c: 'festa', fes: 'primavera', n: ['Carrinho de flores', 'Flower cart', 'Carrito de flores'], p: 120, lv: 2, b: 3, fp: [2, 1.2],
      f: P => { P.b(0x8fd3ff, 0, .55, 0, 1.2, .35, .75); P.b(WHT, 0, .74, 0, 1.28, .06, .83); P.t(W2, .35, .32, .42, .27, .04, PI * 2); P.t(W2, .35, .32, -.42, .27, .04, PI * 2); P.c(W1, -.45, .2, 0, .05, .4); for (const z of [-.3, .3]) { const h = P.c(W1, -.85, .72, z, .03, .6); h.rotation.z = PI / 2 - .2 } const cs = [PNK, YEL, PUR, WHT, RED, ORG]; for (let i = 0; i < 18; i++) { const x = -.5 + (i % 6) * .2, z = -.26 + Math.floor(i / 6) * .26; P.s(LEAF, x, .8, z, .11, .08, .12); P.s(cs[(i * 5) % 6], x, .95 + (i % 3) * .05, z, .1, .08, .1); P.s(YEL, x, 1.02 + (i % 3) * .05, z, .04) } }
    },
    borboletas: {
      c: 'festa', fes: 'primavera', n: ['Dança das borboletas', 'Butterfly dance', 'Danza de las mariposas'], p: 150, lv: 3, b: 3, fp: [1.4, 1.4],
      f: P => { flowers(P, 0, 0, 14, .6, [PNK, YEL, PUR, WHT]); const G = P.g('spin', 0, 0, 0, .7); [[.45, .8, 0, ORG], [-.3, 1.15, .35, BLU], [-.2, .95, -.42, PNK], [.15, 1.45, .2, YEL]].forEach(([x, y, z, c], j) => { const B = G.n(x, y, z, j * 1.6, 1.1); B.s(BLK, 0, 0, 0, .025, .025, .12); for (const s of [-1, 1]) { B.s(c, s * .12, .05, .03, .12, .02, .1).rotation.z = s * .5; B.s(c, s * .09, .03, -.08, .08, .02, .07).rotation.z = s * .5 } }) }
    },
    // ---------------- Do mundo: Sítio ----------------
    carroca: {
      c: 'mundo', w: 'sitio', n: ['Carroça de feno', 'Hay cart', 'Carreta de heno'], p: 160, lv: 4, b: 3, fp: [2.6, 1.6],
      f: P => { P.b(W1, 0, .7, 0, 1.8, .12, 1.1); for (const z of [-.55, .55]) P.b(W2, 0, .9, z, 1.8, .3, .06); P.b(W2, -.9, .9, 0, .06, .3, 1.1); for (const z of [-.62, .62]) { const w = P.t(W2, .2, .5, z, .45, .05, PI * 2); for (let i = 0; i < 4; i++) P.b(W2, .2, .5, z, .06, .9, .04).rotation.z = i * PI / 4; P.c(W1, .2, .5, z, .08, .08).rotation.x = PI / 2 } for (const z of [-.25, .25]) P.b(W2, 1.3, .6, z, 1, .06, .06); P.s(0xf2d48a, -.1, 1.05, 0, .8, .3, .5); P.s(0xe8c66a, .3, 1.15, .1, .5, .25, .4) }
    },
    poco: {
      c: 'mundo', w: 'sitio', n: ['Poço', 'Well', 'Pozo'], p: 140, lv: 3, b: 3, fp: [1.6, 1.6],
      f: P => { P.c(STN, 0, .35, 0, .62, .7, .62, 12); P.c(0x2a4a5a, 0, .71, 0, .5, .02); for (const x of [-.55, .55]) P.b(W2, x, 1.05, 0, .1, 1.4, .1); const r = P.k(RED, 0, 1.95, 0, .9, .5, 4); r.rotation.y = PI / 4; P.c(W1, 0, 1.5, 0, .06, 1.2).rotation.z = PI / 2; P.c(0xe8d2a0, 0, 1.3, 0, .01, .4); P.ct(W1, 0, 1.05, 0, .12, .1, .18); P.b(W2, .68, 1.4, .12, .04, .25, .04) }
    },
    espantalho: {
      c: 'mundo', w: 'sitio', n: ['Espantalho', 'Scarecrow', 'Espantapájaros'], p: 80, lv: 2, b: 2, fp: [1.2, 1],
      f: P => { P.c(W2, 0, .9, 0, .06, 1.8); P.c(W2, 0, 1.35, 0, .05, 1.2).rotation.z = PI / 2; P.b(0x4a7ac9, 0, 1.15, 0, .55, .6, .3); for (let i = 0; i < 3; i++) P.b(0xff6f61, -.15 + i * .15, 1.15, .155, .04, .6, .005); for (const s of [-1, 1]) P.b(0x4a7ac9, s * .45, 1.35, 0, .35, .18, .2); P.s(0xe8d2a0, 0, 1.65, 0, .2, .22, .2); P.c(0xe8c66a, 0, 1.82, 0, .38, .03); P.c(0xe8c66a, 0, 1.92, 0, .17, .18); eyes(P, 1.68, .18, .07, .025); for (const s of [-1, 1]) P.k(0xf2d48a, s * .62, 1.35, 0, .05, .14, 6).rotation.z = -s * PI / 2 }
    },
    porteira: {
      c: 'mundo', w: 'sitio', n: ['Porteira', 'Farm gate', 'Tranquera'], p: 70, lv: 2, b: 1, fp: [3, .5],
      f: P => { for (const x of [-1.4, 1.4]) P.b(W2, x, .65, 0, .16, 1.3, .16); for (let i = 0; i < 4; i++) P.b(W1, 0, .3 + i * .25, 0, 2.6, .1, .06); const d = P.b(W1, 0, .67, .02, 2.75, .1, .06); d.rotation.z = Math.atan2(.75, 2.6) }
    },
    vaca: {
      c: 'mundo', w: 'sitio', n: ['Vaca malhada', 'Spotted cow', 'Vaca manchada'], p: 220, lv: 5, b: 3, fp: [2, 1.2],
      f: P => { const Q = quad(P, { ry: PI / 2, s: 1.35, c: WHT, sp: BLK, n: 0xffb3c8, e: 'cai', horn: CRM, leg: .38 }); Q.s(0xffb3c8, 0, .43, -.05, .12, .08, .1); Q.s(GOLD, 0, .56, .54, .05) }
    }
  };
  // ---- prédios da Vila (fase 3): aparecem quando um projeto termina; não são vendidos na loja ----
  const sign = (P, c, y, z, w) => { P.b(W3, 0, y, z, (w || .9) + .08, .36, .05); P.b(c, 0, y, z + .03, w || .9, .28, .02) };
  const awning = (P, w, y, z, c1, c2) => { const n = Math.round(w / .22); for (let i = 0; i < n; i++) { const a = P.b(i % 2 ? c1 : c2, -w / 2 + (i + .5) * w / n, y, z, w / n, .05, .5); a.rotation.x = .45 } };
  Object.assign(C.D, {
    quadro: {
      c: 'vila', vila: 'quadro', n: ['Quadro de projetos', 'Project board', 'Tablero de proyectos'], p: 0, lv: 0, b: 1, fp: [1.6, .7],
      f: P => { for (const x of [-.65, .65]) P.c(W2, x, .8, 0, .07, 1.6); P.b(W1, 0, 1.15, 0, 1.4, .9, .08); P.b(0xc9a16b, 0, 1.15, .05, 1.28, .78, .02); const r = P.k(RED, 0, 1.78, 0, .95, .3, 4); r.rotation.y = PI / 4; r.scale.z = .3;
        [[-.4, 1.3, YEL], [0, 1.32, PNK], [.4, 1.28, BLU], [-.25, .95, LGR], [.25, .95, WHT]].forEach(([x, y, c]) => { P.b(c, x, y, .07, .3, .26, .01); P.s(RED, x, y + .1, .08, .025) }) }
    },
    museu: {
      c: 'vila', vila: 'museu', n: ['Museu das Abelhas', 'Bee Museum', 'Museo de las Abejas'], p: 0, lv: 0, b: 4, fp: [3.2, 2.6],
      f: P => { P.b(STN, 0, .1, 0, 3.1, .2, 2.5); P.b(0xd8d2c8, 0, .25, .1, 2.9, .1, 2.2); P.b(CRM, 0, 1.05, -.3, 2.6, 1.6, 1.4); for (const x of [-1.1, -.37, .37, 1.1]) P.c(WHT, x, 1.05, .7, .13, 1.6, .13, 10);
        P.b(0xd8d2c8, 0, 1.92, .1, 2.9, .14, 2.2); const r = P.k(0xe8e2d6, 0, 2.35, .1, 1.9, .7, 4); r.rotation.y = PI / 4; r.scale.z = .62; P.b(W3, 0, .75, .41, .6, 1, .04);
        const b = P.n(0, 2.25, .98, 0, .5); b.s(YEL, 0, 0, 0, .35, .3, .42); for (const z of [-.12, .12]) b.s(BLK, 0, 0, z, .36, .31, .07); b.s(WHT, .2, .2, 0, .2, .08, .12); b.s(WHT, -.2, .2, 0, .2, .08, .12) }
    },
    velaria: {
      c: 'vila', vila: 'velaria', n: ['Velaria', 'Candle shop', 'Velería'], p: 0, lv: 0, b: 3, fp: [2.4, 2.2],
      f: P => { house(P, 0xfff1d6, 0x8a6aa8, 1.9, 1.5, 1.7); P.b(W3, -.4, .55, .86, .5, 1.05, .04); P.b(BLU, .45, 1, .86, .42, .4, .03); sign(P, CRM, 1.72, .9, .8); P.c(WHT, -.1, 1.72, .95, .07, .22); P.l(0xffc96b, -.1, 1.88, .95, .05, .08, .05); P.c(0xffd23f, .15, 1.7, .95, .06, .18); P.l(0xffc96b, .15, 1.84, .95, .04, .07, .04) }
    },
    padaria: {
      c: 'vila', vila: 'padaria', n: ['Padaria', 'Bakery', 'Panadería'], p: 0, lv: 0, b: 3, fp: [2.4, 2.2],
      f: P => { house(P, 0xffe0b0, 0xd9774a, 1.9, 1.5, 1.7); P.b(W3, -.4, .55, .86, .5, 1.05, .04); P.b(BLU, .45, 1, .86, .42, .4, .03); P.b(STN, .55, 2.2, -.3, .3, .8, .3); awning(P, 1.9, 1.38, .98, WHT, RED); sign(P, CRM, 1.72, .9, .8); P.s(0xd9a05b, 0, 1.73, .95, .2, .09, .07) }
    },
    casacha: {
      c: 'vila', vila: 'casacha', n: ['Casa de Chá', 'Tea house', 'Casa de Té'], p: 0, lv: 0, b: 3, fp: [2.4, 2.4],
      f: P => { P.c(0xe8f7e0, 0, .75, 0, .95, 1.5, .95, 12); P.k(0x58b84c, 0, 1.85, 0, 1.25, .8, 12); P.b(W3, 0, .55, .93, .5, 1.05, .05); P.b(BLU, -.6, 1, .72, .34, .34, .03).rotation.y = -.6; P.b(BLU, .6, 1, .72, .34, .34, .03).rotation.y = .6;
        const t = P.n(0, 2.4, 0, 0, .8); t.s(WHT, 0, 0, 0, .25, .2, .25); t.c(WHT, .25, .05, 0, .03, .2).rotation.z = -.8; t.s(WHT, 0, .2, 0, .06) }
    },
    doceria: {
      c: 'vila', vila: 'doceria', n: ['Doceria', 'Candy shop', 'Dulcería'], p: 0, lv: 0, b: 3, fp: [2.4, 2.2],
      f: P => { house(P, 0xffd6e5, 0xff8fb1, 1.9, 1.5, 1.7); P.b(W3, -.4, .55, .86, .5, 1.05, .04); P.b(BLU, .45, 1, .86, .42, .4, .03); awning(P, 1.9, 1.38, .98, WHT, PNK); const L = P.n(.95, 0, .9); L.c(WHT, 0, .55, 0, .03, 1.1); L.t(PNK, 0, 1.2, 0, .16, .07, PI * 2); L.s(YEL, 0, 1.2, 0, .1, .1, .04) }
    },
    restaurante: {
      c: 'vila', vila: 'restaurante', n: ['Restaurante da Vila', 'Village restaurant', 'Restaurante del Pueblo'], p: 0, lv: 0, b: 4, fp: [3, 2.6],
      f: P => { house(P, 0xfff3dc, 0x3d8a4a, 2.4, 1.6, 1.8); P.b(W3, 0, .55, .91, .6, 1.05, .04); for (const x of [-.8, .8]) P.b(BLU, x, 1, .91, .45, .4, .03); awning(P, 2.4, 1.45, 1.05, WHT, 0x3d8a4a); sign(P, CRM, 1.85, .95, 1.1);
        P.c(WHT, 0, 1.85, 1, .12, .02).rotation.x = PI / 2; for (const x of [-.9, .9]) { P.c(W1, x, .35, 1.45, .28, .05); P.c(W2, x, .18, 1.45, .04, .35) } }
    },
    coreto: {
      c: 'vila', vila: 'coreto', n: ['Coreto da Praça', 'Bandstand', 'Quiosco de música'], p: 0, lv: 0, b: 6, fp: [3, 3], seat: [[0, 1.2, 0]],
      f: P => { P.c(STN, 0, .2, 0, 1.4, .4, 1.4, 8); P.c(CRM, 0, .42, 0, 1.3, .05, 1.3, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + PI / 8; P.c(WHT, Math.cos(a) * 1.15, 1.25, Math.sin(a) * 1.15, .06, 1.6) } P.k(RED, 0, 2.4, 0, 1.55, .9, 8); P.s(YEL, 0, 2.9, 0, .12);
        const G = P.g('bob', 0, 2.2, 0, 2); G.s(BLK, 0, 0, 0, .06); G.c(BLK, .05, .12, 0, .012, .24) }
    },
    // ---- prêmios do Museu das Abelhas: um por sala completa ----
    vitrineFavo: {
      c: 'abelhas', mus: 'abelhas', n: ['Vitrine do favo dourado', 'Golden honeycomb case', 'Vitrina del panal dorado'], p: 0, lv: 0, b: 6, fp: [1.4, 1.2],
      f: P => { P.b(W3, 0, .35, 0, 1.2, .7, 1); P.b(W1, 0, .72, 0, 1.25, .05, 1.05); for (let i = 0; i < 7; i++) { const a = i / 6 * PI * 2, r = i ? .22 : 0, h = P.c(GOLD, Math.cos(a) * r, 1.05, Math.sin(a) * r * .2, .12, .08, .12, 6); h.rotation.x = PI / 2 } P.b(GLASS, 0, 1.1, 0, 1.1, .7, .9) }
    },
    arcoFlores: {
      c: 'jardim', mus: 'flores', n: ['Arco de flores do museu', 'Museum flower arch', 'Arco de flores del museo'], p: 0, lv: 0, b: 6, fp: [2.4, .8],
      f: P => { for (const x of [-1, 1]) P.c(W1, x, .9, 0, .07, 1.8); P.t(LEAF, 0, 1.8, 0, 1, .09, PI); for (let i = 0; i <= 12; i++) { const a = i / 12 * PI; P.s([PNK, YEL, PUR, WHT, ORG][i % 5], Math.cos(a), 1.8 + Math.sin(a), 0, .13) } flowers(P, -1, .25, 5, .3, [PNK, YEL]); flowers(P, 1, .25, 5, .3, [PUR, WHT]) }
    },
    pomarMini: {
      c: 'jardim', mus: 'arvores', n: ['Árvore dourada do museu', 'Museum golden tree', 'Árbol dorado del museo'], p: 0, lv: 0, b: 6, fp: [1.6, 1.6],
      f: P => { P.c(TER, 0, .25, 0, .5, .5, .4, 12); P.c(W2, 0, 1, 0, .1, 1.5); P.s(GRN, 0, 1.9, 0, .7, .6, .7); P.s(LEAF, .3, 2.2, .1, .45); P.s(LEAF, -.3, 2.15, -.1, .45); for (const [x, y, z] of [[.4, 1.8, .45], [-.45, 1.9, .35], [.1, 2.4, .4], [-.2, 1.6, -.5], [.5, 2.1, -.3]]) P.s(GOLD, x, y, z, .1) }
    },
    ninhoGrande: {
      c: 'bichos', mus: 'bichos', n: ['Torre dos passarinhos', 'Bird and butterfly tower', 'Torre de pájaros'], p: 0, lv: 0, b: 6, fp: [1.4, 1.4], fx: 'bird',
      f: P => { P.c(W2, 0, 1.1, 0, .1, 2.2); for (const [y, c, s] of [[.9, YEL, .9], [1.6, BLU, .8], [2.3, RED, .7]]) { const n = P.n(0, y, 0, y, s); house(n, c, W3, .6, .5, .5); n.c(BLK, 0, .25, .26, .07, .02).rotation.x = PI / 2 } const G = P.g('float', .5, 1.4, .3, 1.5); G.s(ORG, -.07, 0, 0, .09, .01, .07); G.s(ORG, .07, 0, 0, .09, .01, .07) }
    }
  });
  // textos da loja de enfeites e da beleza
  // ---------------- Do mundo: os biomas (fase 4). Bichos, uma peça típica e o prêmio da sala do museu ----------------
  const GLD = 0xff9a1f, GLD2 = 0xffb340, RIO = { c: 0x4f8f86, o: { roughness: .15 } }, BAIA = { c: 0x5a9fb4, o: { roughness: .15 } };
  // palmeira de folhas compridas (açaí, juçara) e de leque (buriti, carandá)
  const palm = (P, x, z, h, fc, n) => { n = n || 7; P.ct(0x8a6a4a, x, h / 2, z, .06, .1, h, 8); for (let i = 0; i < n; i++) { const q = P.n(x, h, z, i / n * PI * 2); const f = q.s(fc || 0x3f9a3a, .42, -.1, 0, .48, .05, .12); f.rotation.z = -.4 } P.s(0x6b8e3a, x, h, z, .1) };
  const fan = (P, x, z, h) => { P.ct(0x7a6a5a, x, h / 2, z, .08, .12, h, 8); for (let i = 0; i < 9; i++) { const q = P.n(x, h + .05, z, i / 9 * PI * 2); const f = q.b(0x5aa04a, .38, .12, 0, .7, .03, .16); f.rotation.z = .5 } };
  // macaquinho sentado (mico-leão, sagui): rabo comprido, juba ou tufos brancos
  const monkey = (P, o) => {
    const Q = P.g('bob', o.x || 0, o.y || 0, o.z || 0, o.sp || 1.2, o.ph); Q.o.rotation.y = o.ry || 0; Q.o.scale.setScalar(o.s || 1);
    Q.s(o.c, 0, .26, 0, .17, .22, .15); Q.s(o.m || o.c, 0, .55, .04, .19, .17, .18); Q.s(o.f, 0, .53, .17, .085, .09, .05); eyes(Q, .57, .21, .035, .018);
    for (const s of [-1, 1]) { Q.ln(o.c, s * .12, .34, .06, s * .16, .12, .16, .035); Q.s(o.c, s * .09, .06, .08, .06, .05, .09) }
    if (o.tuft) for (const s of [-1, 1]) Q.s(WHT, s * .17, .58, .02, .05, .07, .04);
    for (let i = 0; i < 6; i++) { const a = i / 6, b = (i + 1) / 6; Q.ln(o.rg && i % 2 ? o.rg : o.c, 0, .14 - a * .35, -.12 - Math.sin(a * 1.4) * .3, 0, .14 - b * .35, -.12 - Math.sin(b * 1.4) * .3, .03) }
    return Q
  };
  const stork = (Q, nc, y) => { Q.c(nc, 0, y + .08, .13, .07, .25, .07); Q.t(0xe3262f, 0, y, .12, .075, .03, PI * 2, PI / 2) };
  Object.assign(C.D, {
    // Mata Atlântica
    mico: {
      c: 'mundo', w: 'mata', n: ['Mico-leão-dourado', 'Golden lion tamarin', 'Tití león dorado'], p: 300, lv: 30, b: 3, fp: [1.2, 1.2],
      f: P => { P.c(W2, 0, .2, 0, .3, .4, .3, 10); P.c(0xa8744a, 0, .41, 0, .27, .02, .27, 10); monkey(P, { y: .42, c: GLD, m: GLD2, f: 0x6b3d22, s: 1.1 }) }
    },
    tucano: {
      c: 'mundo', w: 'mata', n: ['Tucano', 'Toucan', 'Tucán'], p: 280, lv: 31, b: 3, fp: [1, 1],
      f: P => { P.c(W2, 0, .25, 0, .22, .5, .22, 10); const Q = bird(P, { y: .5, s: 1.25, c: BLK, w: BLK, h: BLK, bk: ORG, bl: .1, lg: .06, lc: BLU, an: 'bob', sp: 1.4 }); Q.s(WHT, 0, .36, .2, .11, .1, .06); const k = Q.k(ORG, 0, .44, .5, .08, .4, 10); k.rotation.x = PI / 2; Q.s(BLK, 0, .44, .7, .03) }
    },
    sagui: {
      c: 'mundo', w: 'mata', n: ['Saguis no galho', 'Marmosets on a branch', 'Tities en la rama'], p: 260, lv: 32, b: 3, fp: [1.4, 1],
      f: P => { P.c(W2, 0, .35, 0, .07, .7, .07, 8); P.c(W2, 0, .7, 0, .05, 1.3, .05, 8).rotation.z = PI / 2; const o = { c: 0x8a7a6a, m: 0x5a4a3a, f: 0xe8d8c0, tuft: 1, rg: 0x3a2a1a }; monkey(P, Object.assign({ x: -.32, y: .72, s: .7 }, o)); monkey(P, Object.assign({ x: .34, y: .72, s: .6, ph: 1.3, ry: .4 }, o)) }
    },
    bromelias: {
      c: 'mundo', w: 'mata', n: ['Bromélias na pedra', 'Bromeliads on a rock', 'Bromelias en la roca'], p: 180, lv: 30, b: 3, fp: [1.4, 1.2],
      f: P => { P.s(0x8c9a86, 0, .25, 0, .6, .35, .5); P.s(0x7c8a76, .35, .15, .2, .3, .2, .3);
        [[-.2, .55, .05, 1, RED], [.25, .45, .15, .8, ORG], [.45, .25, .35, .6, PNK]].forEach(([x, y, z, s, c]) => { const Q = P.n(x, y, z, 0, s); for (let i = 0; i < 7; i++) { const q = Q.n(0, 0, 0, i / 7 * PI * 2); const l = q.s(0x3fa04a, .18, .08, 0, .22, .04, .07); l.rotation.z = .6 } Q.k(c, 0, .2, 0, .06, .3, 8) }) }
    },
    cachoeira: {
      c: 'mundo', w: 'mata', mus: 'w_mata', n: ['Cachoeira da Mata', 'Forest waterfall', 'Cascada del bosque'], p: 0, lv: 0, b: 6, fp: [2.4, 2],
      f: P => { P.c(WATER, 0, .04, .35, .95, .06, .6, 24); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; rock(P, Math.cos(a), .35 + Math.sin(a) * .65, .8, 0x8c9a86) }
        P.s(0x7d8a78, 0, .6, -.6, .9, .65, .45); P.s(0x8c9a86, -.55, 1.05, -.65, .45, .5, .4); P.s(0x8c9a86, .55, 1.1, -.62, .45, .55, .4); P.s(0x6f7c6a, 0, 1.35, -.7, .5, .35, .35);
        const G = P.g('flick', 0, .75, -.25, 1); G.b(STREAM, 0, 0, 0, .45, 1.3, .08); G.s(WHT, 0, -.62, .1, .3, .08, .15);
        bush(P, -.9, -.3, .7, 0x2f8a3a); bush(P, .95, -.2, .6, 0x2f8a3a); flowers(P, .7, .7, 4, .2, [RED, PNK]) }
    },
    // Caatinga
    tatu: {
      c: 'mundo', w: 'caatinga', n: ['Tatus-bola', 'Three-banded armadillos', 'Tatús bolita'], p: 320, lv: 45, b: 3, fp: [1.4, 1],
      f: P => { const Q = P.g('bob', -.25, 0, 0, .8); Q.s(0xb8865a, 0, .22, 0, .26, .2, .34); for (let i = -2; i <= 2; i++) Q.t(0x9a6a40, 0, .22, i * .1, .24, .02, PI); Q.s(0xc99a6a, 0, .16, .36, .09, .08, .12);
        for (const s of [-1, 1]) Q.k(0xc99a6a, s * .05, .26, .34, .03, .08, 4); eyes(Q, .2, .43, .04, .015); for (const sx of [-1, 1]) for (const sz of [-1, 1]) Q.c(0x9a6a40, sx * .12, .04, sz * .18, .035, .08);
        const t = Q.k(0x9a6a40, 0, .12, -.36, .04, .12, 6); t.rotation.x = -PI / 2;
        const B = P.g('rockx', .42, 0, .1, 1.2); B.s(0xb8865a, 0, .17, 0, .17); for (let i = 0; i < 3; i++) B.t(0x9a6a40, 0, .17, 0, .172, .015, PI * 2, 0, i * .6 - .6, 0) }
    },
    asabranca: {
      c: 'mundo', w: 'caatinga', n: ['Asa-branca na cerca', 'Picazuro pigeons on a fence', 'Palomas en la cerca'], p: 240, lv: 46, b: 2, fp: [1.4, .6],
      f: P => { for (const x of [-.6, .6]) P.c(0x8a7d70, x, .45, 0, .06, .9, .06, 8); for (const y of [.4, .75]) P.b(0x8a7d70, 0, y, 0, 1.4, .06, .05);
        const o = { c: 0x8a8a9a, w: 0xe8e8ee, h: 0x7a7a8a, bk: BLK, bl: .07, lg: .04, lc: 0xc0504a }; bird(P, Object.assign({ x: .25, y: .78, ry: PI / 2, s: .9, an: 'peck', sp: .8 }, o)); bird(P, Object.assign({ x: -.35, y: .78, ry: -PI / 2, s: .8, an: 'bob', sp: 1.1 }, o)) }
    },
    calango: {
      c: 'mundo', w: 'caatinga', n: ['Calango na pedra', 'Lizard on a rock', 'Lagartija en la piedra'], p: 200, lv: 47, b: 2, fp: [1.2, 1],
      f: P => { P.s(0xc9b8a0, 0, .2, 0, .55, .28, .45); const Q = P.g('breathe', 0, .44, 0, 1.6); Q.o.rotation.y = .5; Q.s(0x7a9a4a, 0, .04, 0, .1, .06, .26); Q.s(0x8aa85a, 0, .06, .27, .07, .05, .09); eyes(Q, .1, .32, .04, .015);
        Q.ln(0x7a9a4a, 0, .03, -.22, .12, .02, -.55, .03); for (const sx of [-1, 1]) for (const sz of [-1, 1]) Q.ln(0x6a8a3a, sx * .07, .03, sz * .12, sx * .17, -.02, sz * .16, .02); for (let i = 0; i < 4; i++) Q.s(0xd9c27a, 0, .09, -.12 + i * .08, .025) }
    },
    mandacaru: {
      c: 'mundo', w: 'caatinga', n: ['Mandacaru florido', 'Flowering mandacaru cactus', 'Mandacarú en flor'], p: 150, lv: 45, b: 3, fp: [1.2, 1.2],
      f: P => { const G = 0x4f8f4a; P.c(G, 0, 1, 0, .2, 2, .2, 10); P.s(G, 0, 2, 0, .2, .1, .2); for (const s of [-1, 1]) { P.c(G, s * .3, .9, 0, .07, .3, .07, 8).rotation.z = PI / 2; P.c(G, s * .42, 1.25, 0, .13, .8, .13, 10); P.s(G, s * .42, 1.65, 0, .13, .07, .13) }
        P.s(WHT, 0, 2.08, 0, .12, .07, .12); P.s(YEL, 0, 2.12, 0, .04); P.s(0xe3262f, .42, 1.72, 0, .06); rock(P, .5, .4, .8, 0xc9b8a0); rock(P, -.45, .35, .6, 0xc9b8a0) }
    },
    carranca: {
      c: 'mundo', w: 'caatinga', mus: 'w_caatinga', n: ['Carranca do São Francisco', 'São Francisco river figurehead', 'Mascarón del São Francisco'], p: 0, lv: 0, b: 6, fp: [1.4, 1.4],
      f: P => { P.c(W2, 0, .35, 0, .45, .7, .45, 12); P.c(W1, 0, .71, 0, .5, .04, .5, 12); P.c(W2, 0, 1.05, -.05, .14, .7, .14, 8); const H = P.n(0, 1.5, .05);
        for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; H.s(i % 2 ? 0x2a1a10 : 0x4a2a14, Math.cos(a) * .36, Math.sin(a) * .36, -.08, .16, .16, .12) }
        H.s(0xd9663a, 0, 0, 0, .34, .36, .3); for (const s of [-1, 1]) { H.s(WHT, s * .13, .1, .26, .08, .07, .04); H.s(BLK, s * .13, .1, .3, .035); H.k(0xd9663a, s * .26, .3, .02, .06, .14, 4).rotation.z = -s * .4 }
        H.s(0x8a2a1a, 0, -.12, .26, .16, .08, .06); for (let i = -2; i <= 2; i++) H.b(WHT, i * .05, -.07, .3, .03, .04, .02); H.s(0xc9552e, 0, 0, .32, .06, .08, .07) }
    },
    // Amazônia
    boto: {
      c: 'mundo', w: 'amazonia', n: ['Boto-cor-de-rosa', 'Pink river dolphin', 'Delfín rosado'], p: 420, lv: 60, b: 4, fp: [2, 2],
      f: P => { P.c(RIO, 0, .04, 0, .9, .06, .9, 24); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; rock(P, Math.cos(a) * .95, Math.sin(a) * .95, .7, 0x7d7a6a) }
        const G = P.g('float', 0, .1, 0, 1.6); G.o.rotation.y = .6; const b = G.s(0xff9fbf, 0, .12, 0, .16, .15, .42); b.rotation.x = -.35; G.c(0xff9fbf, 0, .26, .45, .04, .3, .04, 8).rotation.x = PI / 2 - .35;
        G.s(0xffb3cc, 0, .26, .22, .13); eyes(G, .3, .32, .07, .02); G.b(0xf08aa8, 0, .3, -.05, .03, .12, .2); G.s(0xf08aa8, 0, 0, -.42, .14, .03, .07) }
    },
    arara: {
      c: 'mundo', w: 'amazonia', n: ['Arara no poleiro', 'Macaw on a perch', 'Guacamayo en la percha'], p: 380, lv: 61, b: 3, fp: [1, 1],
      f: P => { P.c(W2, 0, .7, 0, .05, 1.4, .05, 8); P.c(W2, 0, 1.4, 0, .04, .7, .04, 8).rotation.z = PI / 2; P.c(W1, 0, .03, 0, .3, .06, .3, 12);
        const Q = bird(P, { y: 1.28, s: 1.15, c: 0xe3262f, w: 0x2f6fd6, h: 0xe3262f, bk: 0xf3e2c0, bl: .12, lg: .02, lc: 0x5a5a5a, an: 'bob', sp: .9 }); Q.s(YEL, 0, .26, -.05, .21, .06, .12);
        const t = Q.b(0xe3262f, 0, .1, -.45, .08, .03, .55); t.rotation.x = .9; Q.s(WHT, 0, .44, .26, .06, .05, .03) }
    },
    preguica: {
      c: 'mundo', w: 'amazonia', n: ['Preguiça no galho', 'Sloth on a branch', 'Perezoso en la rama'], p: 400, lv: 62, b: 3, fp: [1.8, .8],
      f: P => { for (const x of [-.75, .75]) P.c(W2, x, .8, 0, .07, 1.6, .07, 8); P.c(W2, 0, 1.55, 0, .06, 1.6, .06, 8).rotation.z = PI / 2; bush(P, -.85, 0, .5, 0x237f3a); bush(P, .9, 0, .5, 0x237f3a);
        const G = P.g('sway', 0, 1.55, 0, .6); G.s(0xa8916a, 0, -.42, 0, .24, .3, .2); G.s(0xe8dcc0, 0, -.5, .16, .13, .12, .07);
        for (const s of [-1, 1]) { G.s(0x5a4a3a, s * .06, -.47, .21, .05, .02, .02); G.ln(0xa8916a, s * .16, -.25, 0, s * .2, 0, 0, .05); G.ln(0xa8916a, s * .14, -.62, 0, s * .3, -.02, .05, .05) } G.s(BLK, 0, -.53, .22, .02); eyes(G, -.47, .22, .06, .018) }
    },
    palafita: {
      c: 'mundo', w: 'amazonia', n: ['Casa de palafita', 'Stilt house', 'Casa sobre pilotes'], p: 500, lv: 60, b: 4, fp: [2.2, 2.2],
      f: P => { P.c(RIO, 0, .03, 0, 1.05, .04, 1.05, 4).rotation.y = PI / 4; for (const x of [-.75, .75]) for (const z of [-.75, .75]) P.c(W2, x, .35, z, .06, .7, .06, 8);
        P.b(W1, 0, .72, 0, 1.8, .08, 1.8); P.b(0xd9b37a, 0, 1.15, -.1, 1.3, .8, 1.1); P.b(W2, 0, 1, .46, .35, .5, .04); P.b(0x9fd3ff, .4, 1.2, .46, .25, .22, .03);
        const r = P.k(0xc9a16b, 0, 1.85, -.1, 1.15, .7, 4); r.rotation.y = PI / 4; r.scale.z = .85; for (let i = 0; i < 5; i++) P.b(W2, 0, .62 - i * .13, 1 + i * .02, .4, .03, .08); for (const x of [-.25, .25]) P.c(W2, x, .4, 1.02, .02, .6, .02, 6) }
    },
    vitoria: {
      c: 'mundo', w: 'amazonia', mus: 'w_amazonia', n: ['Lago das vitórias-régias', 'Giant water lily pond', 'Lago de victorias regias'], p: 0, lv: 0, b: 6, fp: [2.6, 2.6],
      f: P => { P.c(RIO, 0, .04, 0, 1.2, .06, 1.2, 28); for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; rock(P, Math.cos(a) * 1.25, Math.sin(a) * 1.25, .7, 0x7d7a6a) }
        [[-.4, -.3, .55], [.45, .1, .45], [-.1, .55, .35]].forEach(([x, z, r]) => { P.c(0x58b84c, x, .09, z, r, .03, r, 20); P.t(0x8bbf4a, x, .11, z, r, .03, PI * 2, PI / 2) });
        const G = P.g('breathe', .45, .12, .1, .8); for (let i = 0; i < 8; i++) { const q = G.n(0, 0, 0, i / 8 * PI * 2); const p = q.s(i % 2 ? WHT : 0xffc6d9, .1, .08, 0, .12, .05, .06); p.rotation.z = .5 } G.s(YEL, 0, .1, 0, .05) }
    },
    // Cerrado
    loboguara: {
      c: 'mundo', w: 'cerrado', n: ['Lobo-guará', 'Maned wolf', 'Aguará guazú'], p: 450, lv: 75, b: 4, fp: [1.6, 1],
      f: P => { const Q = quad(P, { ry: PI / 2, s: 1.15, c: 0xd9661f, b: 0xe8843a, leg: .55, lc: BLK, e: 'pt', ec: 0xd9661f, n: BLK, t: 'fofo', tc: WHT }); Q.s(BLK, 0, .9, .25, .14, .12, .16) }
    },
    tamandua: {
      c: 'mundo', w: 'cerrado', n: ['Tamanduá-bandeira', 'Giant anteater', 'Oso hormiguero'], p: 450, lv: 76, b: 4, fp: [1.8, 1],
      f: P => { const Q = P.n(0, 0, 0, PI / 2, 1.1); Q.s(0x6a5a4a, 0, .5, 0, .28, .26, .5); const sb = Q.b(BLK, 0, .55, .12, .58, .1, .12); sb.rotation.x = .6; const wb = Q.b(WHT, 0, .57, .2, .6, .05, .06); wb.rotation.x = .6;
        Q.s(0x7a6a5a, 0, .58, .48, .13, .13, .18); const sn = Q.c(0x5a4a3a, 0, .5, .75, .045, .45, .045, 8); sn.rotation.x = PI / 2 + .2; Q.s(BLK, 0, .44, .97, .025); eyes(Q, .64, .55, .06, .018); for (const s of [-1, 1]) Q.s(0x5a4a3a, s * .08, .7, .45, .04, .05, .03);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) Q.c(sz > 0 ? 0xe8e0d0 : 0x4a3a2a, sx * .15, .17, sz * .28, .06, .34);
        const T = Q.g('wag', 0, .55, -.45, .5); const tl = T.s(0x4a3a2a, 0, .1, -.25, .08, .32, .42); tl.rotation.x = .3 }
    },
    seriema: {
      c: 'mundo', w: 'cerrado', n: ['Seriema', 'Red-legged seriema', 'Chuña'], p: 300, lv: 77, b: 3, fp: [1, 1],
      f: P => { const Q = bird(P, { s: 1.25, c: 0xc9b08a, w: 0xa89070, h: 0xd8c4a0, bk: 0xe3262f, bl: .14, lg: .55, lc: 0xe3262f, cr: 0x8a7a5a, an: 'peck', sp: .6 }); Q.c(0xc9b08a, 0, .86, .12, .06, .2, .06) }
    },
    cupinzeiro: {
      c: 'mundo', w: 'cerrado', n: ['Cupinzeiro', 'Termite mound', 'Termitero'], p: 160, lv: 75, b: 2, fp: [1.2, 1.2],
      f: P => { const C1 = 0xb5541e, C2 = 0xa04a1a; P.ct(C1, 0, .55, 0, .25, .55, 1.1, 12); P.s(C2, 0, 1.1, 0, .26, .2, .26); P.s(C1, .3, .3, .2, .3, .3, .28); P.s(C2, -.28, .35, -.15, .28, .35, .26); P.ct(C1, .15, 1.35, .05, .06, .14, .5, 8);
        for (const [x, y, z] of [[.18, .7, .28], [-.2, .9, .2], [.1, .45, .45]]) P.s(0x3a1a0a, x, y, z, .05, .04, .02) }
    },
    buriti: {
      c: 'mundo', w: 'cerrado', mus: 'w_cerrado', n: ['Vereda dos buritis', 'Buriti palm grove', 'Vereda de buritíes'], p: 0, lv: 0, b: 6, fp: [2.4, 2.2],
      f: P => { const s = P.b(STREAM, 0, .03, .3, 2.3, .04, .45); s.rotation.y = .25; fan(P, -.6, -.5, 2.2); fan(P, .55, -.35, 1.7); for (let i = 0; i < 7; i++) P.k(0x8fae4a, -1 + i * .33, .2, .85 + (i % 2) * .1, .08, .4, 5); flowers(P, .7, .7, 4, .25, [YEL, WHT]) }
    },
    // Pantanal
    capivara: {
      c: 'mundo', w: 'pantanal', n: ['Família de capivaras', 'Capybara family', 'Familia de carpinchos'], p: 350, lv: 90, b: 3, fp: [1.8, 1.2],
      f: P => { const a = { c: 0xa8744a, b: 0x9a6a40, leg: .2, n: 0x8a5a33, t: 'fofo', tc: 0xa8744a }; quad(P, Object.assign({ x: -.25, ry: PI / 2.2, s: 1.3 }, a)); quad(P, Object.assign({ x: .55, z: .25, ry: PI / 1.6, s: .75 }, a)) }
    },
    tuiuiu: {
      c: 'mundo', w: 'pantanal', n: ['Tuiuiú', 'Jabiru stork', 'Tuyuyú'], p: 420, lv: 91, b: 4, fp: [1.2, 1.2],
      f: P => { const Q = bird(P, { s: 1.35, c: WHT, w: WHT, h: BLK, bk: BLK, bl: .4, lg: .6, lc: BLK, an: 'peck', sp: .5 }); stork(Q, BLK, .87) }
    },
    jacare: {
      c: 'mundo', w: 'pantanal', n: ['Jacaré na prainha', 'Caiman on the sandbank', 'Yacaré en la playita'], p: 420, lv: 92, b: 3, fp: [2.2, 1.2],
      f: P => { P.c(SAND, 0, .03, 0, 1.05, .06, .6, 20); P.c(BAIA, .55, .035, .3, .5, .05, .3, 16); const Q = P.g('breathe', 0, .06, 0, .7); Q.o.rotation.y = -.2; const D = 0x5a6a3a;
        Q.s(D, 0, .12, 0, .22, .11, .5); Q.s(D, 0, .13, .58, .14, .08, .2); Q.b(D, 0, .1, .82, .16, .07, .3); for (const s of [-1, 1]) { Q.s(0x6a7a4a, s * .08, .22, .55, .04); Q.s(YEL, s * .08, .24, .57, .02) }
        const tl = Q.k(D, 0, .1, -.75, .1, .6, 6); tl.rotation.x = -PI / 2; for (let i = 0; i < 6; i++) Q.k(0x4a5a2a, 0, .23, -.35 + i * .13, .03, .07, 4); for (const sx of [-1, 1]) for (const sz of [-1, 1]) Q.ln(D, sx * .16, .08, sz * .25, sx * .3, .02, sz * .32, .04) }
    },
    chalana: {
      c: 'mundo', w: 'pantanal', n: ['Chalana pantaneira', 'Pantanal river boat', 'Chalana pantanera'], p: 520, lv: 90, b: 4, fp: [2.6, 1.4],
      f: P => { P.c(BAIA, 0, .03, 0, 1.25, .04, .65, 24); const G = P.g('rockx', 0, .12, 0, 1); G.b(WHT, -.1, .15, 0, 1.7, .3, .8); const bw = G.k(WHT, .95, .15, 0, .4, .5, 4); bw.rotation.z = -PI / 2; bw.rotation.x = PI / 4; G.b(BLU, -.1, .3, 0, 1.75, .04, .82);
        G.b(0xfff1c9, -.3, .55, 0, .9, .45, .65); G.b(RED, -.3, .82, 0, 1.05, .06, .78); for (const x of [-.55, -.15]) G.b(0x9fd3ff, x, .58, .33, .22, .16, .02); G.c(W2, .45, .85, 0, .02, .8, .02, 6); G.b(YEL, .55, 1.15, 0, .2, .12, .01) }
    },
    tuiuiuMad: {
      c: 'mundo', w: 'pantanal', mus: 'w_pantanal', n: ['Tuiuiú de madeira', 'Wooden jabiru sculpture', 'Tuyuyú de madera'], p: 0, lv: 0, b: 6, fp: [1.2, 1.2],
      f: P => { P.b(W2, 0, .2, 0, .9, .4, .9); P.b(W1, 0, .42, 0, 1, .05, 1); const Q = bird(P, { y: .45, s: 1.5, c: W1, w: 0xb57a42, h: W3, bk: W3, bl: .38, lg: .45, lc: W3 }); stork(Q, W3, .74) }
    },
    // Pampa
    queroquero: {
      c: 'mundo', w: 'pampa', n: ['Quero-quero e o ninho', 'Southern lapwing and nest', 'Tero y su nido'], p: 260, lv: 105, b: 3, fp: [1.2, 1],
      f: P => { const Q = bird(P, { x: -.2, s: 1.05, c: 0xb8b8b0, w: 0x8a8a84, h: 0x9a9a92, bk: 0xd9663a, bl: .1, lg: .2, lc: 0xd98a8a, cr: BLK, an: 'bob', sp: 1.2 }); Q.s(BLK, 0, .44, .14, .12, .1, .06); Q.s(WHT, 0, .32, .12, .1, .06, .08);
        P.t(0xc9a16b, .4, .06, .1, .16, .05, PI * 2, PI / 2); for (const [x, z] of [[.36, .07], [.45, .13], [.4, .16]]) P.s(0xd8c89a, x, .08, z, .045, .035, .055) }
    },
    ema: {
      c: 'mundo', w: 'pampa', n: ['Ema', 'Greater rhea', 'Ñandú'], p: 480, lv: 106, b: 4, fp: [1.4, 1.4],
      f: P => { const Q = P.g('breathe', 0, 0, 0, .5); Q.o.rotation.y = PI / 3; Q.s(0x9a948a, 0, 1, 0, .42, .38, .52); Q.s(0x7a746a, 0, 1.05, -.35, .3, .28, .25); for (const s of [-1, 1]) { Q.c(0xb8a890, s * .14, .42, 0, .045, .84, .045, 6); Q.s(0xb8a890, s * .14, .03, .06, .06, .03, .1) }
        Q.ln(0x8a847a, 0, 1.15, .35, 0, 1.75, .55, .06); Q.s(0x8a847a, 0, 1.8, .58, .1, .09, .12); const bk = Q.k(0xd8c89a, 0, 1.78, .72, .035, .14, 6); bk.rotation.x = PI / 2; eyes(Q, 1.84, .66, .05, .02) }
    },
    graxaim: {
      c: 'mundo', w: 'pampa', n: ['Graxaim-do-campo', 'Pampas fox', 'Zorro pampeano'], p: 380, lv: 107, b: 3, fp: [1.4, 1],
      f: P => { quad(P, { ry: PI / 2.5, s: 1, c: 0x8a8a84, b: 0xd8d2c8, h: 0x9a948a, n: 0xd8d2c8, leg: .3, lc: 0x5a5a54, e: 'pt', ec: 0x7a7a74, t: 'fofo', tc: 0x5a5a54, wag: 1 }) }
    },
    cuia: {
      c: 'mundo', w: 'pampa', n: ['Cuia de chimarrão gigante', 'Giant chimarrão gourd', 'Mate gigante'], p: 220, lv: 105, b: 3, fp: [1, 1],
      f: P => { P.c(W2, 0, .08, 0, .45, .16, .45, 14); P.s(0x8a9a4a, 0, .65, 0, .42, .5, .42); P.c(0x9aa0a6, 0, 1.08, 0, .33, .08, .33, 16); P.c(0x3f7a2a, 0, 1.12, 0, .3, .02, .3, 16); const b = P.c(MET, .12, 1.4, 0, .025, .8, .025, 8); b.rotation.z = -.25; P.s(MET, .02, 1.05, 0, .05, .03, .05) }
    },
    carreta: {
      c: 'mundo', w: 'pampa', mus: 'w_pampa', n: ['Carreta gaúcha', 'Gaucho ox cart', 'Carreta gaucha'], p: 0, lv: 0, b: 6, fp: [2.8, 1.8],
      f: P => { for (const z of [-.75, .75]) { P.t(W2, 0, .7, z, .65, .06, PI * 2); for (let i = 0; i < 6; i++) P.b(W1, 0, .7, z, .05, 1.3, .05).rotation.z = i * PI / 6; P.c(W2, 0, .7, z, .1, .1, .1, 8).rotation.x = PI / 2 }
        P.c(W2, 0, .7, 0, .05, 1.6, .05, 8).rotation.x = PI / 2; P.b(W1, -.1, 1.05, 0, 1.9, .1, 1.3);
        for (let i = 0; i <= 8; i++) { const a = i / 8 * PI, bx = P.b(0xf3e2c0, -.1, 1.1 + Math.sin(a) * .6, Math.cos(a) * .6, 1.8, .05, .26); bx.rotation.x = PI / 2 - a } P.b(W2, 1.35, .75, 0, 1.2, .07, .07).rotation.z = -.35 }
    }
  });
  Object.assign(C.T, {
    dcIntro: ['Compre quantos quiser e coloque em qualquer ilha. Enfeites deixam a ilha mais bonita, e ilha bonita atrai mais visitantes e clientes.', 'Buy as many as you like and place them on any island. Decorations make an island prettier, and pretty islands bring more visitors and customers.', 'Compra todos los que quieras y ponlos en cualquier isla. Los adornos embellecen la isla, y una isla bonita atrae más visitantes y clientes.'],
    dcInv: ['Guardados', 'Stored', 'Guardados'],
    dcInvNone: ['Nada guardado. No modo Arrumar, toque num enfeite e use Guardar.', 'Nothing stored. In Arrange mode, tap a decoration and use Store.', 'Nada guardado. En el modo Ordenar, toca un adorno y usa Guardar.'],
    dcPut: ['Colocar', 'Place', 'Poner'],
    dcStored: ['Guardado! Está em Loja > Enfeites > Guardados', 'Stored! Find it in Shop > Decorations > Stored', '¡Guardado! Está en Tienda > Adornos > Guardados'],
    dcNoSpace: ['Não tem espaço livre nas suas ilhas', 'There is no free space on your islands', 'No hay espacio libre en tus islas'],
    dcPlaceTip: ['Arraste o enfeite para onde quiser e toque em Pronto', 'Drag the decoration wherever you like, then tap Done', 'Arrastra el adorno adonde quieras y toca Listo'],
    dcRot: ['Girar', 'Turn', 'Girar'],
    dcSto: ['Guardar', 'Store', 'Guardar'],
    fesHi: ['{x} chegou ao sítio! Tem enfeites da festa na Loja', '{x} has come to the farm! Festive decorations are in the Shop', '¡{x} llegó a la granja! Hay adornos de la fiesta en la Tienda'],
    fesCal: ['Calendário de festas', 'Holiday calendar', 'Calendario de fiestas'],
    fesCalT: ['Cada festa traz os enfeites dela na época. O que você já tem é seu para sempre.', 'Each holiday brings its own decorations. What you have is yours to keep.', 'Cada fiesta trae sus adornos en su época. Lo que ya tienes es tuyo para siempre.'],
    dcSeason: ['Só na época: {x}', 'Only during: {x}', 'Solo en: {x}'],
    dcNow: ['é agora!', 'now!', '¡ahora!'],
    beauT: ['Beleza', 'Beauty', 'Belleza'],
    beauUp: ['{x} ficou mais bonita!', '{x} got prettier!', '¡{x} quedó más bonita!'],
    factT: ['Você sabia?', 'Did you know?', '¿Sabías que...?']
  });
  // curiosidades das placas educativas (todas verdadeiras)
  C.FACTS = [
    ['O Brasil tem mais de 250 espécies de abelhas sem ferrão.', 'Brazil has more than 250 species of stingless bees.', 'Brasil tiene más de 250 especies de abejas sin aguijón.'],
    ['A jataí faz um tubinho de cera na entrada do ninho e deixa abelhas vigias tomando conta.', 'The jataí bee builds a little wax tube at its nest entrance, watched by guard bees.', 'La jataí construye un tubito de cera en la entrada del nido, cuidado por abejas guardianas.'],
    ['As abelhas europeias dançam para contar às outras onde estão as flores.', 'Honey bees dance to tell each other where the flowers are.', 'Las abejas melíferas bailan para contarse dónde están las flores.'],
    ['As abelhas enxergam a luz ultravioleta e veem desenhos nas flores que nós não vemos.', 'Bees see ultraviolet light and spot patterns on flowers that we cannot see.', 'Las abejas ven la luz ultravioleta y descubren dibujos en las flores que nosotros no vemos.'],
    ['Bem fechado, o mel dura muitos e muitos anos sem estragar.', 'Kept closed, honey lasts for many, many years without going bad.', 'Bien cerrada, la miel dura muchísimos años sin echarse a perder.'],
    ['A mamangava faz a flor vibrar para soltar o pólen. Isso se chama polinização por vibração.', 'Carpenter bees shake flowers to release pollen. This is called buzz pollination.', 'El abejorro hace vibrar la flor para soltar el polen. Se llama polinización por vibración.'],
    ['Cerca de um terço do que comemos depende de polinizadores como as abelhas.', 'About a third of the food we eat depends on pollinators like bees.', 'Cerca de un tercio de lo que comemos depende de polinizadores como las abejas.'],
    ['As abelhas sem ferrão não picam. Para se defender, algumas mordiscam ou grudam resina no cabelo.', 'Stingless bees cannot sting. To defend themselves, some nibble or stick resin in your hair.', 'Las abejas sin aguijón no pican. Para defenderse, algunas mordisquean o pegan resina en el pelo.'],
    ['A mandaçaia deixa a entrada do ninho tão pequena que só passa uma abelha por vez.', 'The mandaçaia bee keeps its nest entrance so small that only one bee fits through at a time.', 'La mandaçaia deja la entrada del nido tan pequeña que solo pasa una abeja a la vez.'],
    ['As abelhas fazem própolis com a resina das plantas e usam para proteger a casa.', 'Bees make propolis from plant resin and use it to protect their home.', 'Las abejas hacen propóleo con la resina de las plantas y lo usan para proteger su casa.']
  ];
})();
