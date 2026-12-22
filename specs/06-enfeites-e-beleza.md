# 06. Enfeites e beleza

**Estado:** no ar. **Código:** `enfeites.js` e o trecho "enfeites 2.0" em `web/index.html`.

## Catálogo

143 enfeites: parquinho 10, jardim 17, luz e noite 8, água 8, bichos 11, abelhas 9, gigantes 8, festas 29, do mundo 35, e 8 que só vêm de outras partes do jogo, como o museu.

- Podem ser comprados quantas vezes a criança quiser. O limite é o espaço.
- Guardar devolve à caixa de enfeites, sem perda.
- Enfeites de um bioma só são vendidos nele, mas podem ser levados na bagagem.

## Festas

Os enfeites de festa só aparecem na loja durante a época. O que a criança já tem continua dela o ano todo.

| Festa | Quando | Penduricalho |
|---|---|---|
| Ano Novo | 26/12 a 10/1 | Estrelas |
| Natal | 15/11 a 6/1 | Luzinhas |
| Carnaval | de 61 a 46 dias antes da Páscoa (do começo da semana anterior até a Quarta-feira de Cinzas) | Bandeirinhas |
| Festa Junina | junho e julho | Bandeirinhas |
| Páscoa | de 21 dias antes a 7 dias depois | Ovinhos |
| Dia Mundial das Abelhas | 10 a 31 de maio | Bandeirinhas amarelas e pretas |
| Mês do Folclore | agosto | Bandeirinhas |
| Festa da Primavera | 15 a 30 de setembro | Flores |
| Dia das Crianças | 1 a 20 de outubro | Balões |

Durante a festa, tudo pelo relógio do aparelho:

- **Decoração do sítio:** tudo se enfeita sozinho (`fesVaral()`), em qualquer mundo, sem a criança escolher nada: borda e árvores de cada ilha dela, pontes, casas dos ajudantes, Correio, laguinho, barraca e porto. Três enfeites da festa aparecem na borda da ilha principal e um em cada outra ilha.
- **Só cenário:** a decoração não entra no save, não ocupa espaço, não conta beleza e não recebe toque. Ilha, ponte ou casa nova é enfeitada em segundos. Quando a festa acaba, tudo sai.
- **Peso:** as peças entram uma por quadro e são juntadas com `bake()`. Medido no computador com as 11 ilhas e a festa mais pesada (Primavera): cerca de 23% mais triângulos e 24 chamadas de desenho a mais.
- **Aviso:** um recado curto ao entrar no jogo, uma vez por festa (`st.fsv`).
- **Loja:** a aba de enfeites abre em "Festas do ano". No fim dela, o calendário mostra todas as festas e a época de cada uma, sem contagem regressiva.
- **Presente do dia:** traz um enfeite da festa até a criança ter todos. Depois volta à ordem normal.
- **Duas festas juntas** (Natal e Ano Novo): as duas vendem. A primeira de `CF2.FES` decide a decoração e o aviso.

## Efeitos

| Efeito | O que faz |
|---|---|
| Atrai passarinhos | Eles pousam perto |
| Hotel de abelhas | Flores a até 4,5 m aguentam 2 visitas a mais |
| Curiosidade | A placa mostra um fato ao toque |
| Assento | Visitantes e ajudantes sentam |
| Luz | Brilha à noite |

## Beleza

Cada ilha tem de 1 a 5 flores de beleza. Soma os pontos dos enfeites, 0,5 por flor plantada e 1 por árvore (0,5 se muda).

| Pontos | 0 | 6 | 14 | 26 | 40 |
|---|---|---|---|---|---|
| Beleza | 1 | 2 | 3 | 4 | 5 |

Mais beleza traz mais visitantes (de 1 a 8) e clientes mais rápidos na ilha principal.

## Modo Arrumar

- Canteiros, árvores, caixas, enfeites e casas dos ajudantes podem ser arrastados para qualquer lugar livre.
- Onde não cabe, fica vermelho e a peça volta.
- Toque num enfeite para girar ou guardar.

## Visitantes

Chegam pelo porto, andam pelas pontes, sentam e vão embora pelo mesmo caminho. Nunca somem na frente da criança.
