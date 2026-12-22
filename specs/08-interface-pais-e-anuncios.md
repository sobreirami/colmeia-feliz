# 08. Interface, pais e anúncios

**Estado:** no ar. **Código:** `openSheet`, `sheetClick`, `tapPick`, `openGate`, `openPar`, `playAd` em `web/index.html`; `src/ads.js`.

## Tela

- **Em cima:** moedas, nível, potes. Tocar abre os detalhes.
- **Missão:** pequena, à esquerda.
- **À direita:** missões, loja, Vila, balão, abelhas, vídeos, mais.
- **Embaixo:** girar, voltar para casa e a barra de sementes, com até 5 favoritas.

## Toque

1. Ganha o que a criança provavelmente quer: canteiro, caixa e árvore vencem abelha, personagem, visitante e enfeite sem função.
2. Um toque a até 18 px da borda de canteiro, caixa ou árvore ainda conta.
3. Um dedo arrasta o mapa. Dois dedos dão zoom e giram.
4. Placas em cima de um canteiro não roubam o toque dele.

## Telas

- Sobem de baixo e **fecham só no X**.
- Compra: o primeiro toque vira "Confirmar?" e espera 6 segundos.
- Sem moedas: mostra "Faltam N moedas".
- Bloqueado: diz quantas missões ou qual nível falta.
- Avisos: até 3 na fila, sem repetir o mesmo em 8 segundos.

## Área dos pais

Protegida por uma continha.

| Item | Como funciona |
|---|---|
| Avisos | Colmeias cheias, produto pronto, visita do Seu Bento. **Todos desligados no começo** |
| Limite de tempo por dia | Sem limite, 15, 30, 45, 60 ou 90 minutos |
| Fim do tempo | Tela de descanso. "Mais 15 minutos" pede a continha |
| Apagar tudo | Dois toques, com desistência após 3 segundos |

Compartilhar também pede a continha. O cartão mostra só o personagem e o link, sem nome nem dado da criança.

## Vídeos premiados

Sempre por escolha da criança. O limite decidido é de **5 por dia** (`ADMAX`).

| Onde | Troca |
|---|---|
| Menu de bônus | Chuva mágica, frutas prontas ou abelhas 2 vezes mais rápidas por um tempo |
| Volta ao jogo | Mel feito fora |
| Missões: presente em vídeo (2 por dia) e baú das diárias (1 por dia) | Potes ou moedas |
| Oficina | Termina o produto |
| Correio | Mais 15 minutos |

**Diferença conhecida:** os 3 vídeos da tela de Missões têm contagem própria e **não entram nos 5**. Na prática, uma criança pode ver até 8 por dia. Está no topo da [lista de ideias](backlog.md).

Regras: modo infantil, sem personalização, classificação livre. O prêmio é mostrado **antes**. Se o vídeo falha, o jogo avisa e nada é gasto. Nenhum personagem sugere ver vídeo.

## Idiomas

Português, inglês e espanhol, escolhidos pelo idioma do aparelho e trocáveis no jogo.
