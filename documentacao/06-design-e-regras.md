# 06. Design e regras

## A ideia

Uma maquete de brinquedo de ilhas de apicultura flutuando no céu. A criança volta porque o mundo mudou desde ontem, não porque foi pressionada. O ciclo cabe em 3 a 5 minutos: cuidar, produzir, entregar, restaurar, descobrir.

| Inspiração | O que veio dela |
|---|---|
| Animal Crossing | Relógio de verdade, estações, visitantes, museu |
| Hay Day | Produção que faz sentido, pedidos, despensa com limite |
| Stardew Valley | Projetos que restauram a vila |

## Decisões aprovadas

Aprovadas pelo dono do projeto em dezembro de 2026. Mudar uma delas é decisão dele.

1. Despensa com limite, começando em 40 potes.
2. Abelhas nativas produzem menos, e cada pote vale mais.
3. Só plantas que abelhas de verdade visitam.
4. Flores dão néctar, pólen e resina, e cada abelha tem favoritas.
5. Ilhas grandes, com espaço livre e modo Arrumar.
6. Um mundo por bioma, a cada 15 níveis a partir do 30, com viagem livre entre eles.
7. Projetos da Vila que mudam o mapa para sempre.
8. Museu por descoberta, sem sorteio.
9. Oficinas que transformam mel em produtos.
10. Sem competição online, chat ou ranking.
11. Voltar todo dia sem castigo: presente sem sequência, avisos só se os pais ligarem, flores que não murcham pelo relógio.
12. Até 5 vídeos premiados por dia. Hoje os da tela de Missões ficam fora dessa conta; veja a [spec 08](../specs/08-interface-pais-e-anuncios.md#vídeos-premiados).

## O que nunca entra

| Não | Por quê |
|---|---|
| Prêmio sorteado em troca de anúncio ou dinheiro | O ECA Digital proíbe caixas de recompensa em jogos para crianças |
| Sequência de dias que zera | Vira castigo e uso compulsivo |
| Anúncio ao abrir, no meio do jogo ou em faixa | Regra do programa Famílias e respeito à criança |
| Personagem pedindo para ver anúncio | Tática emocional proibida pelo programa Famílias |
| Anúncio personalizado | Proibido para crianças |
| Chat, conta, ranking entre jogadores | Privacidade e segurança |
| Perder abelha, flor ou moeda por ficar fora | Ninguém perde neste jogo |

Referências: [Lei 15.211/2025 (ECA Digital)](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15211.htm), [anúncios no programa Famílias](https://support.google.com/googleplay/android-developer/answer/9893335?hl=pt-BR). Regras mudam: confira a versão atual antes de uma decisão. Este guia não substitui um advogado.

## Aparência

- Céu azul, mel `#f5b82e`, madeira `#4a2c12`. Fonte Fredoka, arredondada.
- O mundo 3D ocupa a tela. A interface parece etiqueta de pote de mel.
- Placar em cima, ferramentas à direita, sementes embaixo, telas que sobem de baixo.
- Tudo é desenhado por código, com formas simples. Não há modelos 3D, imagens nem áudios comprados, e isso evita problema de licença.

## Voz

Brincalhona e carinhosa. Frases curtas, com verbo claro: "Plante 3 flores". Nada de culpa ("suas abelhas estão tristes") nem urgência ("última chance"). Erro explica o que fazer: "Faltam 12 moedas".

## Fatos reais

O jogo ensina. Cada abelha, planta e bicho tem um fato curto e verdadeiro. Fontes usadas: Embrapa, SBPC, Revista Pesquisa FAPESP, USP, Museu da UFMG e o Guia de plantas visitadas por abelhas na Caatinga.

Algumas preferências entre abelha e planta são aproximações. Uma conferência com um meliponicultor continua recomendada e está na [lista de ideias](../specs/backlog.md).

## Aprendido com os testes

As rodadas foram feitas com agentes de IA jogando como crianças de várias idades. Ajudam a achar problemas, mas não substituem crianças de verdade.

- Quem não lê precisa ver **onde** agir. Por isso a missão tem o botão que leva até o lugar.
- Toque errado frustra. O toque agora escolhe canteiro e caixa antes de enfeite, abelha e personagem.
- Tocar fora fechava a tela sem querer. Só o X fecha.
- Comprar por engano era comum. A compra pede dois toques.
- "Apagar tudo" estava fácil demais. Foi para a área dos pais.
