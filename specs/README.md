# Specs

Uma spec diz **o que o jogo deve fazer**, sem depender de ler o código. As de 01 a 08 descrevem o que já está no ar.

| Spec | Cobre |
|---|---|
| [01. Mel e economia](01-mel-e-economia.md) | Produção, caixas, preços, clientes, despensa |
| [02. Plantas e abelhas](02-plantas-e-abelhas.md) | Flores, árvores, espécies, favoritas, florada |
| [03. Ilhas e mundos](03-ilhas-e-mundos.md) | Ilhas, pontes, expansões, biomas, balão, castelo |
| [04. Vila](04-vila.md) | Projetos, oficinas, museu, presente, Seu Bento, feira |
| [05. Progresso e missões](05-progresso-e-missoes.md) | Níveis, títulos, missões |
| [06. Enfeites e beleza](06-enfeites-e-beleza.md) | Loja, modo Arrumar, visitantes |
| [07. Ajudantes e pedidos](07-ajudantes-e-pedidos.md) | Ajudantes, Correio, encomenda grande |
| [08. Interface, pais e anúncios](08-interface-pais-e-anuncios.md) | Toque, telas, área dos pais, vídeos |
| [Lista de ideias](backlog.md) | O que ainda não foi feito |

## Como usar

1. **Mudança pequena** (texto, preço, correção): ajuste a spec do sistema no mesmo pull request.
2. **Funcionalidade nova:** copie o [modelo](_modelo.md) para `specs/NN-nome.md`, preencha e peça o ok antes de programar.
3. **Depois de lançar:** mude o estado para "no ar" e tire o item da lista de ideias.

Tempos são os do aplicativo publicado. O protótipo com "tempos rápidos" roda 6 vezes mais depressa.
