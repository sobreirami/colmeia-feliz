// Ícone e splash desenhados em código (abelha fofa sobre favo).
const sharp = require('sharp'), fs = require('fs');
const hex = (cx, cy, r, fill) => { let p = []; for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i + Math.PI / 6; p.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1)); } return `<polygon points="${p.join(' ')}" fill="${fill}"/>`; };
let comb = '';
for (let row = -1; row < 10; row++) for (let col = -1; col < 9; col++) {
  const r = 78, cx = col * r * 1.732 + (row % 2 ? r * 0.866 : 0), cy = row * r * 1.5;
  comb += hex(cx, cy, r - 6, (row + col) % 3 ? '#ffc93c' : '#ffd766');
}
const bee = `
 <g transform="translate(512,540)">
  <ellipse cx="-150" cy="-170" rx="150" ry="105" fill="#ffffff" opacity=".92" transform="rotate(-25 -150 -170)"/>
  <ellipse cx="150" cy="-170" rx="150" ry="105" fill="#ffffff" opacity=".92" transform="rotate(25 150 -170)"/>
  <ellipse cx="0" cy="40" rx="290" ry="250" fill="#ffb400" stroke="#3b2a1a" stroke-width="22"/>
  <clipPath id="b"><ellipse cx="0" cy="40" rx="279" ry="239"/></clipPath>
  <g clip-path="url(#b)" fill="#3b2a1a"><rect x="-80" y="-260" width="70" height="600"/><rect x="60" y="-260" width="70" height="600"/><rect x="200" y="-260" width="70" height="600"/></g>
  <circle cx="-170" cy="0" r="38" fill="#3b2a1a"/><circle cx="-158" cy="-12" r="13" fill="#fff"/>
  <circle cx="-215" cy="70" r="30" fill="#ff8fa3" opacity=".8"/>
  <path d="M-150 90 q30 30 60 0" stroke="#3b2a1a" stroke-width="16" fill="none" stroke-linecap="round"/>
  <path d="M-210 -170 q-30 -90 -90 -110" stroke="#3b2a1a" stroke-width="16" fill="none" stroke-linecap="round"/><circle cx="-305" cy="-282" r="26" fill="#3b2a1a"/>
 </g>`;
const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><rect width="1024" height="1024" fill="#f5a800"/>${comb}${bee}</svg>`;
const fg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><g transform="translate(512 512) scale(.62) translate(-512 -512)">${bee}</g></svg>`;
const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><rect width="1024" height="1024" fill="#f5a800"/>${comb}</svg>`;
const splash = `<svg xmlns="http://www.w3.org/2000/svg" width="2732" height="2732"><rect width="2732" height="2732" fill="#ffd766"/><g transform="translate(1366 1366) scale(.9) translate(-512 -512)">${bee}</g></svg>`;
(async () => {
  await sharp(Buffer.from(icon)).png().toFile('assets/icon-only.png');
  await sharp(Buffer.from(fg)).png().toFile('assets/icon-foreground.png');
  await sharp(Buffer.from(bg)).png().toFile('assets/icon-background.png');
  await sharp(Buffer.from(splash)).png().toFile('assets/splash.png');
  await sharp(Buffer.from(splash)).png().toFile('assets/splash-dark.png');
  console.log('ok');
})();
