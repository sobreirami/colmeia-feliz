# 02. Save

O save é o bem mais importante do jogo: é o sítio de uma criança. Não existe conta nem cópia na nuvem do jogo, só o backup automático do próprio Android.

## Onde fica

| Lugar | Chave | Para quê |
|---|---|---|
| `localStorage` | `colmeia-feliz-v2` | Principal |
| `localStorage` | `colmeia-feliz-v2-bak` | Cópia de segurança, refeita no máximo a cada minuto |
| `localStorage` | `colmeia-feliz-proto-v1` | Formato do primeiro protótipo, só leitura |
| Preferences (Android) | `save` e `save-bak` | Espelho, gravado no máximo a cada 15 s e sempre ao sair |

Ao abrir: usa o principal; se estiver estragado, a cópia. Depois consulta o Android e recupera de lá se o navegador interno não tiver save ou se o espelho for mais de 2 minutos mais novo.

"Apagar tudo", na área dos pais, limpa todos esses lugares.

## O que é guardado

**Valem para o jogo inteiro**

| Campo | Conteúdo |
|---|---|
| `sv`, `mv` | Versão do save e da lista de missões |
| `lang`, `coins`, `xp`, `unl` | Idioma, moedas, experiência, itens desbloqueados por missão |
| `jt`, `jars` | Potes por espécie e o total |
| `seeds`, `inv`, `pl`, `prp`, `pd` | Sementes, enfeites guardados, pólen, própolis, produtos das oficinas |
| `dsp`, `cst` | Ampliações da despensa, castelo aberto |
| `look`, `owned` | Aparência e roupas |
| `main`, `daily`, `weekly`, `stats` | Missões e estatísticas |
| `big`, `trophy`, `post`, `sd` | Encomenda grande, troféus, Correio, potes vendidos há pouco (preço) |
| `helpers`, `hpd`, `hw` | Ajudantes contratados, diária paga, ilha de trabalho |
| `of`, `pj`, `pjd`, `mu`, `mur`, `bt`, `gd`, `fe`, `rs` | Vila: oficinas, projeto atual e feitos, museu e prêmios, Seu Bento, presente, feira, restaurante |
| `rq`, `rqn` | Pedido da Rainha e contagem |
| `par`, `ptm`, `vol`, `ads` | Pais (avisos e limite), tempo jogado no dia, som, vídeos do dia |
| `fsv` | Última festa avisada, para não repetir o recado |
| `W`, `worlds`, `wl`, `wv`, `spx` | Mundo atual, mundos guardados, hora da saída, mundos visitados, espécies conhecidas |

**Valem para o mundo atual** e viajam para `st.worlds` na mudança (lista `WL` no código):
`plots`, `trees`, `hives`, `land`, `dp`, `pos`, `br`, `pmem`, `bar`, `kit`.

| Campo | Formato |
|---|---|
| `plots[i]` | `{t: flor, at: quando plantou, v: visitas}` ou vazio |
| `trees[i]` | `{t: árvore, at, cyc: começo do ciclo}` ou vazio |
| `hives[]` | `{s: lugar, type: caixa, honey, lv: estrelas}` |
| `dp[]` | Enfeite no chão: `{i: número, k: tipo, l: ilha, x, z, r: giro}` |
| `pos` | Objetos mudados de lugar no modo Arrumar |
| `br` | Estilo das pontes |

## Regras

1. **Listas só crescem no fim.** O índice é a identidade. Colocar um canteiro no meio da lista troca as flores de lugar em todos os saves.
2. **Ids não mudam.** Um id que sumiu do código faz a planta ou o enfeite desaparecer.
3. **Campo novo tem valor padrão.** Use `st.campo|0` ou `st.campo=st.campo||{}`. Pode também entrar em `DEF()`.
4. **Campo que pertence a um mundo entra em `WL`.** Senão ele vaza de um bioma para o outro.
5. **Baixar valores guardados é tirar algo da criança.** Se um limite diminuir, converta o excesso em moedas.

## Como mudar o formato

1. Suba `SV` (hoje 5).
2. Em `migrate()`, acrescente `if(v<6){...}`, sem mexer nas etapas anteriores.
3. Lembre-se de `st.worlds`: `migrate()` recebe só o mundo atual. Se a mudança mexe em campo de `WL`, trate também os mundos guardados.
4. Acrescente um caso em `testes/tests/t1_migrate.js` com um save antigo.
5. Confira `npm test`, um jogo novo e um save avançado.

| Versão | O que converteu |
|---|---|
| 3 | Tulipa, rosa, hibisco e cerejeira viraram manjericão, trevo, assa-peixe e aroeira |
| 4 | Ilhas grandes, posições livres e pontes em rede |
| 5 | Quem estava no nível 30 passou a contar perto do 31, com o máximo novo de 120 |

## Relógio

Quase tudo compara horários (`now()`), então o jogo anda mesmo fechado. Tempos em segundos são multiplicados por `tsv()`: um crescimento de 15 no código são 90 segundos no aplicativo. Mudar o relógio do aparelho pode adiantar o jogo, e isso é aceito: não há competição.
