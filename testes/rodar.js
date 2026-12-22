// Roda os testes sem navegador e resume o resultado. Uso: npm test [-- t9 t10]
// Cada arquivo roda no próprio processo, com o fuso do Brasil: a Vila, as festas e o dia seguem o relógio.
const { spawnSync } = require('child_process'), fs = require('fs'), path = require('path');
const jogo = path.join(__dirname, '../web/index.html'), pasta = path.join(__dirname, 'tests'), so = process.argv.slice(2);
const num = f => +f.match(/^t(\d+)/)[1];
let falhou = 0, total = 0;
const arquivos = fs.readdirSync(pasta).filter(f => /^t\d+.*\.js$/.test(f)).sort((a, b) => num(a) - num(b)).filter(f => !so.length || so.includes('t' + num(f)));
if (!arquivos.length) { console.error('Nenhum teste com esse nome'); process.exit(1); }
for (const f of arquivos) {
  const r = spawnSync(process.execPath, [path.join(pasta, f), jogo], { encoding: 'utf8', maxBuffer: 1 << 28, env: Object.assign({}, process.env, { TZ: 'America/Sao_Paulo' }) });
  const linhas = r.stdout.split('\n'), ok = linhas.filter(l => l.startsWith('PASS')).length, ruins = linhas.filter(l => l.startsWith('FAIL'));
  const macaco = linhas.map(l => l.match(/erros (\d+)\s*$/)).filter(Boolean).pop(); // t5 e t11 contam erros em vez de PASS e FAIL
  const mal = r.status !== 0 || ruins.length || (macaco ? +macaco[1] > 0 : !ok);
  total += ok; if (mal) falhou++;
  console.log((mal ? 'FALHOU ' : 'ok     ') + f + '  ' + (macaco ? 'erros ' + macaco[1] : ok + ' verificações'));
  if (mal) console.log([...ruins, r.stderr.trim()].filter(Boolean).join('\n') || linhas.slice(-15).join('\n'));
}
console.log(falhou ? falhou + ' arquivo(s) com falha' : 'Tudo certo: ' + total + ' verificações');
process.exit(falhou ? 1 : 0);
