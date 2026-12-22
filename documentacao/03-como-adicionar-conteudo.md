# 03. Como adicionar conteúdo

Em todos os casos: nomes em `[português, inglês, espanhol]`, fatos conferidos em fonte, id novo em letras simples e que nunca mais muda. Depois, `npm test` e olhar a tela.

## Texto

Acrescente a chave em `CF2.T` (`dados2.js`) ou no `Object.assign(C.T, ...)` do arquivo do sistema:

```js
minhaChave: ['Faltam {n} {n:pote|potes}', '{n} {n:jar|jars} to go', 'Faltan {n} {n:frasco|frascos}'],
```

Use com `t('minhaChave', {n: 3})`. Chave que não existe aparece crua na tela.

## Flor

1. Do Sítio (vale em todos os mundos): objeto `FL` em `web/index.html`. De um bioma: `M.FL` em `mundos.js`, com `w: ['caatinga']`.
2. Campos: `n` nome, `lvl` nível, `cost` preço, `nec` néctar, `pollen` quanto cada visita rende, `petal` e `center` cores, `h` altura, `grow` crescimento, `bloom` duração usada no cálculo de visitas, `st` formato (`spike`, `ball`, `cluster`, `cup`; sem ele, margarida).
3. Fato para o museu em `V.PF` (`vila.js`) ou no `Object.assign(C.V.PF, ...)` de `mundos.js`.
4. Meses de florada em `V.BLO`, de 0 (janeiro) a 11.
5. Se for favorita de alguma abelha, acrescente em `fav`.

## Árvore

Igual à flor, em `TR` ou `M.TR`. Campos próprios: `blossom` e `fruit` cores, `leaves`, `val` valor da fruta, `sh` formato (`ipe`, `palm`), `pod` fruta em vagem, `bc` cores misturadas, `res: 1` se dá resina.

## Abelha e caixa

1. Espécie em `M.SP`: `w` mundo, `c` e `s` cores, `size`, `speed`, `fav` plantas favoritas, `n`, `f` fato.
2. Caixa em `M.HT`: `w`, `sp`, `lvl`, `p` preço, `cap` mel para encher, `jars` potes, `bees`, `box` cor.
3. Preço do pote em `M.PRICE`. **É isso que coloca o mel na lista de vendas** (`HSP`).
4. Cores do pote em `M.HCOL`.

Polinizadora que não faz mel usa `pol: 1` e fica fora de `M.PRICE`.

## Enfeite

Acrescente em `C.D`, em `enfeites.js`:

```js
meuBanco: {
  c: 'jardim', n: ['Banco azul', 'Blue bench', 'Banco azul'], p: 90, lv: 5, b: 2, fp: [2, 1],
  f: P => { P.b(BLU, 0, .5, 0, 1.6, .1, .5); for (const x of [-.6, .6]) P.b(W2, x, .25, 0, .1, .5, .4) },
  seat: [[0, .1, 0]]
},
```

`c` categoria, `p` preço, `lv` nível, `b` beleza, `fp` espaço no chão em metros, `f` desenho feito de peças simples (`P.b` caixa, `P.c` cilindro, `P.s` esfera, `P.k` cone, `P.t` anel, `P.l` luz, `P.g` parte que se mexe). Opcionais: `seat`, `fx` efeito, `fes` festa, `w` mundo. A frente olha para `+z` e o chão fica em `y = 0`. O começo do arquivo explica cada campo.

O enfeite aparece sozinho na loja, com miniatura desenhada pelo próprio jogo.

### Enfeite de festa

Use `c: 'festa'` e `fes: 'natal'` (ou outra festa de `CF2.FES`). Ele só será vendido naquela época.

### Festa nova

Acrescente em `C.FES`, em `enfeites.js`: `ic` ícone, `n` nome, `w` época em texto, `g` penduricalhos da decoração (`c` cores e `s` forma: `luz`, `star`, `flag`, `ovo`, `flor` ou `bola`) e `on`, que recebe a data e diz se é época. `md(d)` devolve mês e dia, com **janeiro valendo 0** (15 de novembro é `1015`). `pas(d)` devolve os dias desde a Páscoa. Se duas festas coincidem, a que vem primeiro na lista manda na decoração. Acrescente a data nova em `t13_festas.js` e crie pelo menos 3 enfeites.

## Expansão de ilha

Acrescente **no fim** de `CF2.EXP2` (`dados2.js`): `id`, `l` ilha, `p` preço, `at` placa, e os lugares novos em `pl` (canteiros), `tr` (árvores) ou `hv` (caixas). Nunca no meio.

## Missão

- Principal do Sítio: no fim de `MAIN`. Mas as missões dos biomas são juntadas depois dela, então **acrescentar em `MAIN` desloca quem já está nos biomas**. Nesse caso, ajuste `st.main.i` com uma conversão, como a que usa `mv`.
- Dos biomas: no fim de `M.MAIN`.
- `ev` é o acontecimento contado, `n` a quantidade, `own` a condição que já pode estar cumprida, `rw` o prêmio (`c` moedas, `u` desbloqueio, `item` roupa).
- Se a missão acontece num lugar novo, ensine `misAt()` para o botão "Ir" funcionar.

## Receita ou projeto da Vila

Receitas em `V.PR` e na oficina em `V.OF`; projetos no fim de `V.PJ`. Ingredientes: `j:especie` pote, `pl:especie` pólen, `p:produto`, `prp` própolis.

## Mundo novo

É o maior dos trabalhos. Faça uma spec antes.

1. `C.W.id` em `mundos.js`: nome, artigo, nível, cores (`pal`), ilhas com `lands(nível, preço, nomes, kit)`, `rule`, `tree`.
2. Id no fim de `M.ORDER`; espécies, caixas, preços, cores e plantas do bioma.
3. Três bichos em `M.Z`, cada um com um enfeite do mesmo id em `C.D`.
4. Sala do museu em `M.ROOMS`, com prêmio.
5. A regra própria: texto `r_regra` e o comportamento em `wRule`, `wCarry` ou `rainP`.
6. Desenho das árvores de fundo em `decoTree`.
7. O laço que cria `M.MAIN` usa uma lista de mundos: inclua o novo no fim.
8. Nível máximo (`M.MAXL`), título em `M.RANKS` e atalho de teste (`#tstL`).
9. Testes: `t10_mundos.js` e `t11_mundos_macaco.js`.
