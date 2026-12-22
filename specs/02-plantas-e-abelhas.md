# 02. Plantas e abelhas

**Estado:** no ar. **Código:** `FL`, `TR`, `SP` em `web/index.html`; `M.SP`, `M.FL`, `M.TR` em `mundos.js`; florada e fatos em `vila.js`.

## Flores

Vida: semente, broto, crescida, aberta, murcha. A flor aberta **não murcha pelo relógio**, e sim depois de receber as visitas que aguenta. Murcha, dá 1 ou 2 sementes (25% de chance de 2), 1 moeda, e o canteiro fica livre.

| Flor | Abre em | Preço | Néctar | Carga |
|---|---|---|---|---|
| Margarida | início | 3 | 2 | 1 |
| Girassol | missão | 6 | 3 | 1 |
| Lavanda | missão | 10 | 3 | 2 |
| Manjericão | nível 4 | 8 | 4 | 2 |
| Trevo-branco | 7 | 12 | 5 | 2 |
| Assa-peixe | 10 | 16 | 5 | 3 |
| Alecrim-do-campo | 12 | 14 | 3 | 1, com resina |
| Flor de maracujá | 13 | 20 | 6 | 2 |
| Cosmos | 16 | 26 | 7 | 3 |
| Orquídea | 29 | 26 | não dá mel | |
| Urucum | sementes do Seu Bento | 24 | 6 | 3 |
| Chanana (Caatinga) | 45 | 30 | 6 | 3 |
| Marmeleiro (Caatinga) | 46 | 34 | 7 | 2 |
| Macela (Pampa) | 105 | 60 | 8 | 3 |

A orquídea só atrai a abelha-das-orquídeas.

## Árvores

Ciclo que se repete: cresce, folhas, flores, fruta. A fruta espera a colheita.

- **Do Sítio (13):** laranjeira, macieira, limoeiro, mangueira, aroeira-pimenteira, jabuticabeira, pitangueira, ingazeiro, ipê-roxo, araçazeiro, jerivá, pau-brasil, manacá-da-serra.
- **Dos biomas (14):**

| Bioma | Árvores |
|---|---|
| Mata Atlântica | Quaresmeira |
| Caatinga | Catanduva, angico, umbuzeiro, jucazeiro, cajueiro |
| Amazônia | Jenipapeiro, açaizeiro |
| Cerrado | Ipê-amarelo, cagaiteira, pequizeiro |
| Pantanal | Cumbaru, tarumã |
| Pampa | Gabirobeira |

Plantas do Sítio podem ser plantadas em qualquer mundo. As de um bioma, só nele.

## Abelhas

| Abelha | Mundo | Favoritas |
|---|---|---|
| Europeia | Sítio | qualquer uma |
| Jataí | Sítio | araçá, jerivá |
| Mandaçaia | Sítio | ipê-roxo, manacá |
| Uruçu | Sítio | ingá, pau-brasil |
| Mirim | Sítio | jerivá, araçá |
| Mamangava | Sítio | maracujá |
| Abelha-das-orquídeas | Sítio | orquídea |
| Guaraipo | Mata Atlântica | quaresmeira, jabuticabeira |
| Iraí | Mata Atlântica | aroeira |
| Borá | Mata Atlântica | pitangueira |
| Jandaíra | Caatinga | catanduva, cajueiro |
| Abelha-branca | Caatinga | umbuzeiro |
| Abelha-mosquito | Caatinga | chanana |
| Uruçu-boca-de-renda | Amazônia | urucum, açaí |
| Uruçu-amarela | Cerrado | ipê, cagaiteira |
| Mirim do Pantanal | Pantanal | cumbaru, tarumã |
| Mourela | Pampa | macela, gabirobeira |

Com a favorita florida, a abelha vai nela em 75% das vezes (80% para mamangava e abelha-das-orquídeas). Na chuva, todas voltam para casa.

## Florada

Cada planta tem os meses em que floresce de verdade no Brasil. Na florada, a flor aguenta 1 visita a mais e a árvore rende 3 em vez de 2. As estações são as do hemisfério sul.

## Regra

Planta nova precisa ser visitada por abelhas na vida real, com fonte. Tulipa, rosa, hibisco e cerejeira saíram por esse motivo.
