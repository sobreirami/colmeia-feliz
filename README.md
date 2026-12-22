<p align="center">
  <img src="docs/loja/feature-graphic.png" alt="Colmeia Feliz" width="720">
</p>

<h1 align="center">Colmeia Feliz</h1>

<p align="center">
  Jogo infantil de apicultura para Android. A criança cuida de um sítio de abelhas,<br>
  conhece espécies nativas de verdade e viaja de balão pelos biomas do Brasil.
</p>

<p align="center">
  <a href="https://play.google.com/store/apps/details?id=com.colmeiafeliz.app"><b>Baixar na Google Play</b></a> ·
  <a href="https://colmeiafeliz.com.br">Site</a> ·
  <a href="https://colmeiafeliz.com.br/privacidade.html">Privacidade</a> ·
  <a href="https://colmeiafeliz.com.br/termos.html">Termos</a>
</p>

## O jogo em imagens

<table>
  <tr>
    <td align="center"><img src="docs/loja/pt/1-sitio.png" alt="Sítio com canteiros, abelhas e barraca" width="200"><br><b>O Sítio</b><br>flores, abelhas e barraca</td>
    <td align="center"><img src="docs/loja/pt/2-amazonia.png" alt="Ilha da Amazônia com palmeiras e canteiros" width="200"><br><b>Amazônia</b><br>um dos seis biomas</td>
    <td align="center"><img src="docs/loja/pt/3-vila.png" alt="Vila com prédios coloridos e balão" width="200"><br><b>A Vila</b><br>oficinas, museu e feira</td>
    <td align="center"><img src="docs/loja/pt/4-viagem.png" alt="Lista de mundos para viajar de balão" width="200"><br><b>Viagem de balão</b><br>ir e voltar quando quiser</td>
  </tr>
  <tr>
    <td align="center"><img src="docs/loja/pt/5-abelhas.png" alt="Guia das abelhas" width="200"><br><b>Guia das abelhas</b><br>17 espécies com fatos reais</td>
    <td align="center"><img src="docs/loja/pt/6-enfeites.png" alt="Loja de enfeites" width="200"><br><b>Enfeites</b><br>mais de 100 para montar a ilha</td>
    <td align="center"><img src="docs/loja/pt/7-guarda-roupa.png" alt="Guarda-roupa do personagem" width="200"><br><b>Guarda-roupa</b><br>personagens, roupas e acessórios</td>
    <td align="center"><img src="docs/loja/pt/8-missoes.png" alt="Tela de missões" width="200"><br><b>Missões</b><br>principais, diárias e semanais</td>
  </tr>
</table>

As mesmas imagens existem em [inglês](docs/loja/en) e [espanhol](docs/loja/es).

## O que tem dentro

| | |
|---|---|
| **Mundos** | Sítio, Mata Atlântica, Caatinga, Amazônia, Cerrado, Pantanal e Pampa, cada bioma com uma regra própria |
| **Abelhas** | 17 espécies, a maioria nativa do Brasil, com 19 tipos de caixa |
| **Plantas** | 14 flores e 27 árvores |
| **Enfeites** | 143, colocados livremente em qualquer ilha. 29 são de festas e só aparecem na época |
| **Progresso** | 120 níveis, 39 missões principais no Sítio e mais 18 nos biomas |
| **Vila** | oficinas, projetos, museu, visitantes e feira de domingo |
| **Idiomas** | português, inglês e espanhol |

O jogo funciona sem internet e não tem conta, chat, compras com dinheiro nem prêmio sorteado. Ninguém perde. O único anúncio é o vídeo premiado que a criança escolhe ver, em modo infantil e com limite diário.

## Como rodar

Precisa de Node 24 ou mais novo (é a versão usada pelo build oficial).

```bash
npm ci
npm test                # testes sem navegador
npm run build           # gera www/ a partir de web/
npx serve www           # ou qualquer servidor de arquivos estáticos
```

Abra o endereço no navegador, de preferência no modo de celular com 360 x 720. Fora do Android, os anúncios e os avisos não existem, e o jogo segue funcionando.

Para gerar o aplicativo Android nesta máquina (Java 21 e Android SDK instalados):

```bash
AD_TEST=1 AD_UNIT_ID=ca-app-pub-3940256099942544/5224354917 npm run sync
cd android && ./gradlew assembleDebug
```

Na prática isso raramente é necessário: **cada merge na `main` já gera o APK de teste e o pacote da loja** no GitHub Actions. O passo a passo está em [Build e publicação](documentacao/04-build-e-publicacao.md).

## Estrutura do repositório

| Pasta | O que é |
|---|---|
| [`web/`](web) | **O jogo.** `index.html` tem a interface e a lógica; `js/` tem os dados e textos |
| [`src/ads.js`](src/ads.js) | Ponte com o Android: anúncio, compartilhar, save e avisos |
| [`android/`](android) | Projeto Android (Capacitor) |
| [`testes/`](testes) | Testes automáticos do jogo, rodados com `npm test` |
| [`scripts/`](scripts) | Gera `www/`, o ícone e a arte de destaque |
| [`assets/`](assets) | Imagens de origem do ícone e da tela de abertura |
| [`store/`](store) | Textos da ficha da Google Play em três idiomas |
| [`docs/`](docs) | **O site publicado** em colmeiafeliz.com.br. Não guardar documentação interna aqui |
| [`documentacao/`](documentacao) | Guias para quem vai mexer no projeto |
| [`specs/`](specs) | Como cada sistema do jogo deve funcionar, o modelo de spec nova e a lista de ideias |

`www/` e `node_modules/` são gerados e não entram no Git.

## Por onde começar

| Quero | Leia |
|---|---|
| Pedir uma mudança para o Claude | [CLAUDE.md](CLAUDE.md), que ele lê sozinho ao abrir o repositório |
| Entender como o código funciona | [Arquitetura](documentacao/01-arquitetura.md) |
| Criar uma flor, abelha, enfeite ou mundo | [Como adicionar conteúdo](documentacao/03-como-adicionar-conteudo.md) |
| Conferir uma mudança | [Testes](documentacao/05-testes.md) |
| Lançar uma versão | [Build e publicação](documentacao/04-build-e-publicacao.md) |
| Saber o que pode e o que não pode num jogo infantil | [Design e regras](documentacao/06-design-e-regras.md) |
| Escolher o próximo trabalho | [Lista de ideias](specs/backlog.md) |
