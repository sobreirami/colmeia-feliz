# 01. Mel e economia

**Estado:** no ar. **Código:** `web/index.html` (`necOf`, `hiveTap`, `sell`, `dyn`, `buyHive`, `upHive`).

## Do néctar ao pote

1. A flor aberta tem néctar, que volta aos poucos (1 a cada 66 s).
2. A abelha sai da caixa, visita e volta com a carga da planta.
3. A caixa enche até o limite e **espera**. Nada estraga.
4. A criança colhe só quando está cheia. Antes disso, o toque mostra "Enchendo: 4 de 12".
5. Os potes vão para a despensa. Se só couber uma parte, o resto fica na caixa.

Com o jogo fechado, cada caixa ganha 1 de mel a cada 3 minutos até encher.

Carga por visita: a da flor (`pollen`); árvore 2, ou 3 na florada. Regras de bioma mudam esse valor ([spec 03](03-ilhas-e-mundos.md)).

## Caixas

| Caixa | Nível | Preço | Mel para encher | Potes | Abelhas |
|---|---|---|---|---|---|
| Madeira (europeia) | início | 60 | 12 | 3 | 2 |
| Jataí | missão | 90 | 10 | 1 | 3 |
| Mandaçaia | missão | 150 | 16 | 2 | 3 |
| Colorida (europeia) | missão | 200 | 20 | 4 | 3 |
| Uruçu | 21 | 260 | 18 | 2 | 3 |
| Mirim | 23 | 320 | 14 | 1 | 5 |
| Mamangava | 26 | 500 | não faz mel | | 2 |
| Abelha-das-orquídeas | 29 | 700 | não faz mel | | 3 |
| Real (europeia) | 30 | 1.200 | 24 | 5 | 4 |

As caixas dos biomas estão na [spec 03](03-ilhas-e-mundos.md). O preço sobe 25% do valor base a cada caixa que a criança já tem no mundo.

**Estrelas:** até 3, e 4 a partir do nível 25. Cada uma dá +1 pote e +2 de capacidade. Custam 1,5, 3, 6 e 10 vezes o preço da caixa, mais 2, 4, 7 e 10 de pólen da própria espécie.

**Dividir:** caixa nativa com pelo menos 1 estrela pode ser dividida em duas, por 2 potes e 4 pólens da espécie e 2 própolis. Na Caatinga, com a Dona Jandira, custa metade.

**Polinizadoras:** com mamangava, a fruta vale 50% a mais. Com a abelha-das-orquídeas, cada flor tem 1 néctar a mais.

## Despensa

40 potes no começo. Cada ampliação soma 20, até 10 vezes. A primeira custa 120, e o preço sobe 1,8 vez a cada uma. O Castelo dá mais 60. Máximo: 300.

Presente que não cabe vira moedas pelo preço base. **Nada se perde.**

## Preço do pote

| Mel | Moedas | Mel | Moedas | Mel | Moedas |
|---|---|---|---|---|---|
| Europeia | 5 | Guaraipo | 26 | Mosquito | 28 |
| Jataí | 20 | Iraí | 22 | Boca-de-renda | 34 |
| Mandaçaia | 18 | Borá | 16 | Uruçu-amarela | 38 |
| Uruçu | 24 | Jandaíra | 30 | Mirim do Pantanal | 36 |
| Mirim | 30 | Abelha-branca | 24 | Mourela | 40 |

- O preço varia de 70% a 110%. Cada pote vendido baixa 2%, e o mercado esquece 1 pote a cada 3 minutos.
- Dias especiais somam: Dia das Abelhas (20/5) 50%; Natal, Ano Novo, Festa Junina, Páscoa e Dia das Crianças 30%; domingo 25%. Vale só um por vez.

## Clientes

- Até 1 por vez abaixo do nível 3, 2 abaixo do 6 e 3 depois. Mais 1 se a ilha principal tiver beleza 4 ou 5.
- Horário de pico: 11h às 13h e 18h às 20h.
- Quem aceita qualquer mel leva o tipo que mais sobra.
- Quem quer uma espécie que a criança não tem espera um pouco e vai embora sem reclamar.
- A barraca pode ser fechada. O jogo pergunta antes.
- Potes guardados para um pedido do Correio não são vendidos.

## Não pode mudar sem querer

- Todo produto precisa ter um destino. Se um tipo de mel começar a sobrar, há um problema de economia.
- Preços e produção são conferidos em `testes/tests/t3_economy.js`.
