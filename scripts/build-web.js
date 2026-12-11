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
];
for (const [a, b] of swaps) {
  if (!html.includes(a)) throw new Error('Trecho não encontrado: ' + a);
  html = html.replace(a, b);
}
fs.writeFileSync(path.join(out, 'index.html'), html);
fs.copyFileSync(path.join(root, 'node_modules/three/build/three.min.js'), path.join(out, 'lib/three.min.js'));
console.log('www/ pronto');
