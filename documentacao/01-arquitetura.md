# 01. Arquitetura

O jogo é uma página web que roda dentro de um aplicativo Android. Não há servidor: tudo acontece e fica guardado no aparelho.

```
web/index.html + web/js/*.js        o jogo
        │  npm run build (scripts/build-web.js)
        ▼
www/                                 cópia de lançamento, com Three.js local e a ponte de anúncios
        │  npx cap sync android
        ▼
android/                             aplicativo (Capacitor 9)  →  APK de teste e AAB da loja
```

O mesmo `web/index.html` também serve de protótipo no navegador. Por isso existem duas velocidades: o protótipo pode usar "tempos rápidos", e o build trava o aplicativo nos tempos de lançamento (`tsv()` vale 6).

## Ordem de carga

1. Three.js r128
2. `js/dados2.js` cria `window.CF2`
3. `js/enfeites.js` acrescenta `CF2.D`, `DCAT`, `FES`, `FX`, `FACTS`
4. `js/vila.js` acrescenta `CF2.V`
5. `js/mundos.js` acrescenta `CF2.M` e os biomas em `CF2.W`
6. O script principal do `index.html` junta tudo e começa o jogo

O script principal é um bloco `{ }`, então nada dele fica visível em `window`. Os testes abrem uma porta própria (`globalThis.__G`), que não existe para o jogador.

## Mapa do `web/index.html`

As linhas são aproximadas e mudam com o tempo. O nome entre aspas ou a função é o que vale para procurar.

| Linhas | Parte | Procure por |
|---|---|---|
| 11 a 185 | Estilo visual | `<style>` |
| 190 a 230 | Placar, botões e tela inicial | `id="pCoins"`, `id="start"` |
| 240 a 335 | Textos e tradução | `const T=`, `t(`, `nm(` |
| 338 a 446 | Flores, árvores, abelhas, caixas, ilhas, roupas, missões, níveis | `FL`, `TR`, `SP`, `HT`, `LANDS`, `EXP`, `W`, `MAIN`, `XP`, `need` |
| 448 a 494 | Save e conversão de saves antigos | `estado salvo`, `migrate` |
| 505 a 520 | Som, gerado por código, sem arquivos de áudio | `som sintetizado` |
| 522 a 640 | Câmera, luz, peças 3D, ilhas e pontes | `cena e câmera`, `bake`, `EDGES` |
| 677 a 762 | Enfeites e beleza | `enfeites 2.0`, `beauCalc` |
| 765 a 960 | Porto, encomenda grande, ajudantes, barraca, Correio | `HELP`, `RUSH`, `genOrder` |
| 961 a 990 | Compartilhar | `openShareCard`, `doShare` |
| 1016 a 1130 | Canteiros, árvores, colmeias, clientes, abelhas, personagem | `plotPos`, `treePos`, `slotPos` |
| 1203 a 1243 | Missões | `periods`, `ev(`, `misAt` |
| 1244 a 1396 | Telas e cliques | `openSheet`, `sheetClick` |
| 1397 a 1500 | Ações do jogo, vendas, comportamento das abelhas | `plotTap`, `hiveTap`, `sell`, `decide` |
| 1509 a 1630 | Toque, gestos, modo Arrumar, botões, idioma | `tapPick`, `arrSet` |
| 1632 a 1704 | Início, ganho fora do jogo, kits das ilhas, castelo | `offGain`, `kitGive`, `castle` |
| 1705 a 1798 | Dia e noite, chuva, bichinhos | `skyTick`, `RAIN` |
| 1800 a 1985 | Vila | `Fase 3: a Vila` |
| 1990 a 2106 | Mundos e viagem | `travel`, `wRule` |
| 2107 até o fim | Porta dos testes, laço principal, save nativo | `__X`, `function frame`, `rsf` |

## Como as partes conversam

- **`st`** é o estado inteiro do jogo. Mudou, chame `save()` e `ui()`.
- **`ev('nome', n)`** é o aviso central de "aconteceu algo": soma experiência, estatística, missões e feira. Toda ação nova que conta para missão passa por ele.
- **`openSheet(tipo, html)`** abre uma tela. Os botões usam `data-act`, tratado em `sheetClick`; Vila e mundos têm os próprios (`vilaAct`, `mundosAct`).
- **`BUYS`** lista as ações de compra que pedem confirmação ("Confirmar?"). Compra nova entra nessa lista.
- **`toast(texto)`** mostra um aviso. A fila guarda no máximo 3 e não repete o mesmo em 8 segundos.
- **`frame()`** é o laço principal, limitado a cerca de 30 quadros por segundo para esquentar menos o celular. O passo de tempo nunca passa de 0,05 s.

## Mundos e recarga

Só um mundo existe na memória por vez. `WID` é lido do save **no começo do script**, e ilhas, cores e listas são montadas a partir dele. Viajar guarda o mundo atual em `st.worlds`, traz os campos do outro, salva e **recarrega a página** por trás da tela do balão.

## Celular e desempenho

- Peças paradas são juntadas por material com `bake()`. `userData.nb` deixa um objeto de fora, quando ele precisa se mexer.
- Objetos com `visible=false` não são desenhados. Os que têm só escala zero continuam custando.
- `userData.skip` faz o toque ignorar o objeto.
- A resolução é limitada a 1,5 vez a da tela, e a sombra usa um mapa de 1024.

## Ponte com o Android (`src/ads.js`)

| Objeto | Uso | Sem Android |
|---|---|---|
| `NativeAds` | Vídeo premiado do AdMob | Mostra um vídeo de mentira do protótipo |
| `NativeShare` | Menu de compartilhar | Usa o do navegador, se houver |
| `NativeSave` | Cópia do save nas Preferences | Só `localStorage` |
| `NativeNotif` | Avisos agendados, sem horário exato | Sem avisos |

## Pontos de atenção conhecidos

- A fonte Fredoka vem do Google Fonts. Sem internet na primeira abertura, o jogo usa a fonte do aparelho. Trazer a fonte para dentro do aplicativo está na [lista de ideias](../specs/backlog.md).
- O `index.html` é grande e tem linhas muito longas. Procure por nome, não leia inteiro.
- O título da página ainda diz "protótipo". Não aparece no aplicativo.
