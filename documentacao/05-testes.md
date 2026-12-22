# 05. Testes

```bash
npm test             # tudo que roda sem navegador, menos de 1 minuto
npm test -- t3 t9    # só os arquivos citados
```

Precisa só do Node. O comando usa o fuso de São Paulo, porque festas, feira e dia e noite seguem o relógio. Ele não faz parte do GitHub Actions: rode antes de abrir o pull request.

## O que cada um cobre

`testes/harness.js` carrega a lógica real do `web/index.html` com a tela e o 3D simulados.

| Arquivo em `testes/tests/` | Cobre |
|---|---|
| `t1_migrate` | Conversão de saves antigos |
| `t2_save` | Save estragado e cópia de segurança |
| `t3_economy` | Preços, vendas, despensa |
| `t4_paths` | Ajudantes e visitantes andam pelas pontes |
| `t5_monkey` | 3.000 ações aleatórias em todas as telas |
| `t6_deco` | Enfeites, beleza, festas |
| `t7_helpers` | Casa, rotina e salário dos ajudantes |
| `t8_amb` | Dia, noite e chuva |
| `t9_vila` | Vila e área dos pais |
| `t10_mundos` | Níveis até 120, viagem e regra de cada bioma |
| `t11_mundos_macaco` | Ações aleatórias nos seis biomas |
| `t12_ilhas` | Expansões, árvores nativas e kits |
| `t13_festas` | Calendário de festas, loja só na época, decoração do sítio, aviso, presente do dia e limite de vídeos |

`node testes/smoke.js web/index.html 600` joga sozinho por 600 rodadas. Rode com `TZ=America/Sao_Paulo`.

**Resultado em 22/12/2026:** 376 verificações passaram, e os dois testes de ações aleatórias terminaram sem erro.

O harness lê o script por texto e troca alguns trechos. Se mudar a estrutura do `index.html` ou renomear funções usadas pelos testes, ajuste também o harness.

## No navegador

Precisam de `npm ci` e do Playwright com Chromium, que não está nas dependências do projeto. No ambiente em nuvem do Claude Code ele já vem instalado; em outra máquina, instale com `npm i --no-save playwright && npx playwright install chromium`.

| Comando | Confere |
|---|---|
| `node testes/navegador/vis9.js` | 40 conferências de toque, avisos e telas num celular simulado |
| `node testes/navegador/vis9b.js` | Toque em canteiros cobertos por placas |
| `node testes/navegador/bees.js` | Guia das abelhas |
| `node testes/loja/loja.js pt 3 /tmp/capturas final` | Tira as capturas da loja |
| `node testes/agentes/driver.js 8123 /tmp/agente` | Abre um "celular" comandado por HTTP, usado para testes com agentes que jogam como crianças |

`vis9` pode falhar de vez em quando em "boneco perto do canteiro": em 22/12/2026 passou em 2 de 3 rodadas, sem mudança no jogo. A causa não foi investigada. Se só esse falhar, rode de novo.

As capturas e fotos vão para `/tmp/colmeia/`.

## Abrir o jogo num ponto escolhido

Salve como `/tmp/abrir.js` e rode **na raiz do repositório**, depois de `npm run build`:

```bash
node /tmp/abrir.js mata 40     # mundo e nível; a foto sai em /tmp/jogo.png
```

```js
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const raiz = path.resolve('www'), [mundo = 'sitio', nivel = '20'] = process.argv.slice(2);
const srv = http.createServer((q, r) => { const f = path.join(raiz, q.url.split('?')[0] === '/' ? 'index.html' : q.url.split('?')[0]); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(b) }) }).listen(0, async () => {
  const nav = await chromium.launch(), pg = await nav.newPage({ viewport: { width: 360, height: 720 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, locale: 'pt-BR', timezoneId: 'America/Sao_Paulo' });
  const erros = []; pg.on('pageerror', e => erros.push(e.message));
  const L = +nivel; let xp = 0; for (let i = 1; i < L; i++) xp += i < 30 ? 40 + 40 * i : 1240 + 12 * (i - 30);
  await pg.addInitScript(s => { if (!localStorage.getItem('colmeia-feliz-v2')) localStorage.setItem('colmeia-feliz-v2', JSON.stringify(s)) },
    { sv: 5, mv: 2, lang: 'pt', W: mundo, xp, coins: 50000, plots: [], land: { apiario: true, jardim: true, praca: true } });
  await pg.goto('http://localhost:' + srv.address().port); await pg.waitForTimeout(2500);
  await pg.locator('#play').click(); await pg.waitForTimeout(4000);
  await pg.screenshot({ path: '/tmp/jogo.png' }); console.log('erros:', erros); await nav.close(); srv.close();
});
```

No navegador, a tela inicial do protótipo (`web/index.html`, sem build) também tem um atalho para pular de nível e a opção de tempos rápidos. No aplicativo os dois ficam escondidos.

## Lista para conferir com os olhos

- Jogo novo: a primeira missão aparece e dá para plantar, colher e vender.
- Save avançado: nada sumiu, nada mudou de lugar.
- 360 x 720: nenhum texto cortado nos três idiomas, nenhum botão coberto.
- Uma viagem de ida e volta para um bioma.
- Fechar e abrir: o progresso continua.
- De noite: `timezoneId` ou o relógio simulado ajudam a ver.
- Se mexeu no Android: a versão de **release** abre num emulador.
