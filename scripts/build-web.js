// Gera www/ a partir de web/index.html para o APK:
// - Three.js local (sem internet)
// - tempos de lançamento fixos (sem "modo rápido")
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(root, 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'lib'), { recursive: true });
let html = fs.readFileSync(path.join(root, 'web/index.html'), 'utf8');
const swaps = [
  ['<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>', '<script src="lib/three.min.js"></script>'],
  ['const tsv=()=>st.fast===false?6:1;', 'const tsv=()=>6;'],
  ['<label class="fast">', '<label class="fast" style="display:none">'],
  ['<label class="tst">', '<label class="tst" style="display:none">'],
];
for (const [a, b] of swaps) {
  if (!html.includes(a)) throw new Error('Trecho não encontrado: ' + a);
  html = html.replace(a, b);
}
const unit = process.env.AD_UNIT_ID || 'ca-app-pub-8070947297751249/1661813756';
const test = process.env.AD_TEST === '1';
html = html.replace('<script src="lib/three.min.js"></script>', `<script>window.ADCFG=${JSON.stringify({ unit, test })}</script><script src="lib/three.min.js"></script><script src="lib/ads.js"></script>`);
fs.writeFileSync(path.join(out, 'index.html'), html);
require('esbuild').buildSync({ entryPoints: [path.join(root, 'src/ads.js')], bundle: true, format: 'iife', minify: true, outfile: path.join(out, 'lib/ads.js') });
fs.copyFileSync(path.join(root, 'node_modules/three/build/three.min.js'), path.join(out, 'lib/three.min.js'));
// dados do jogo em arquivos separados (web/js -> www/js)
fs.cpSync(path.join(root, 'web/js'), path.join(out, 'js'), { recursive: true });
console.log('www/ pronto');
