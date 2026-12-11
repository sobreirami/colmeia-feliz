const sharp=require('sharp'),fs=require('fs');
const src=fs.readFileSync(__dirname+'/make-icon.js','utf8');
const hex=(cx,cy,r,fill)=>{let p=[];for(let i=0;i<6;i++){const a=Math.PI/3*i+Math.PI/6;p.push((cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1))}return `<polygon points="${p.join(' ')}" fill="${fill}"/>`};
let comb='';for(let row=-1;row<6;row++)for(let col=-1;col<14;col++){const r=60,cx=col*r*1.732+(row%2?r*.866:0),cy=row*r*1.5;comb+=hex(cx,cy,r-5,(row+col)%3?'#ffc93c':'#ffd766')}
const bee=src.match(/const bee = `([\s\S]*?)`;/)[1];
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="500"><rect width="1024" height="500" fill="#f5a800"/>${comb}
<g transform="translate(-60 -40) scale(.6)">${bee}</g>
<text x="640" y="230" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="92" fill="#fff" stroke="#6b4226" stroke-width="10" paint-order="stroke">Colmeia</text>
<text x="640" y="335" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="92" fill="#fff" stroke="#6b4226" stroke-width="10" paint-order="stroke">Feliz</text></svg>`;
sharp(Buffer.from(svg)).png().toFile('assets/feature-graphic.png').then(()=>sharp('assets/icon-only.png').resize(512,512).png().toFile('assets/icon-512.png')).then(()=>console.log('ok'));
