# Colmeia Feliz: guia para o Claude

Jogo infantil de apicultura para Android, publicado na Google Play (`com.colmeiafeliz.app`). HTML, CSS e JavaScript puro com Three.js r128, empacotado com Capacitor 9. Sem framework, sem servidor, sem conta.

O dono do projeto faz tudo por vibe coding. Responda em **português**, em linguagem simples. **Escreva o código e prepare os assets você mesmo**: não proponha caminhos que exijam que ele programe, desenhe ou contrate alguém.

## Comandos

```bash
npm ci
npm test          # testes sem navegador, menos de 1 minuto (npm test -- t3 t9 roda só alguns)
npm run build     # web/ -> www/ (falha se um trecho esperado do index.html sumir)
npm run sync      # build + npx cap sync android (Node 24+)
```

Os testes não rodam no GitHub Actions: rode `npm test` antes do pull request. Eles não veem a tela, então abra também o jogo no navegador com a receita de [documentacao/05-testes.md](documentacao/05-testes.md).

## Onde fica cada coisa

| Arquivo | Conteúdo |
|---|---|
| `web/index.html` | CSS, interface, textos antigos e **toda a lógica** (cerca de 2.150 linhas, muitas bem longas) |
| `web/js/dados2.js` | `window.CF2`: ilhas do Sítio, pontes, expansões, enfeites que vêm com as ilhas, textos |
| `web/js/enfeites.js` | `CF2.D`: catálogo e desenho 3D dos enfeites, festas, placas de curiosidade |
| `web/js/vila.js` | `CF2.V`: estações, florada, museu, oficinas, projetos, feira |
| `web/js/mundos.js` | `CF2.M` e os seis biomas em `CF2.W`: abelhas, caixas, plantas, bichos, missões |
| `src/ads.js` | `NativeAds`, `NativeShare`, `NativeSave`, `NativeNotif` |
| `scripts/build-web.js` | Gera `www/`, troca o Three.js por cópia local e trava os tempos de lançamento |
| `testes/` | `harness.js` carrega o jogo no Node; `tests/` tem os casos |
| `docs/` | **Site público** (GitHub Pages) |

Os arquivos de `web/js/` carregam nessa ordem, antes do script principal. Procure no `index.html` pelos cabeçalhos `/* ---------- ... */` e `// ---------- ... ----------`, ou pelo nome da função. Use `grep -n ... | cut -c1-300`: algumas linhas têm milhares de caracteres.

## Regras que não podem quebrar

### Save das crianças
- O jogo está publicado. **Nenhuma mudança pode apagar ou estragar um save.**
- Canteiros, árvores, caixas, `CF2.EXP2`, `MAIN` e `CF2.M.MAIN` são guardados **por posição na lista**. Só acrescente no fim. Nunca insira no meio, reordene ou remova. Atenção: `M.MAIN` é juntada depois de `MAIN`, então missão nova no Sítio exige uma conversão ([como fazer](documentacao/03-como-adicionar-conteudo.md#missão)).
- Não renomeie nem apague ids de flor, árvore, abelha, caixa, enfeite, ilha ou roupa. Se for inevitável, suba `SV` e trate em `migrate()`.
- Campo novo no save precisa funcionar quando não existir (saves antigos).
- Detalhes em [documentacao/02-save.md](documentacao/02-save.md).

### Crianças e lei
- Nada de sorteio, caixa surpresa, sequência de dias que zera, compra com dinheiro, chat, ranking entre jogadores ou pressão para continuar.
- Ninguém perde nada por ficar fora. A colmeia enche e espera.
- Anúncio só premiado, por escolha da criança, com limite por dia (`ADMAX` = 5), em modo infantil (`src/ads.js`). Nenhum personagem pede para ver anúncio.
- Compartilhar e a área dos pais ficam atrás da continha (`openGate`). Avisos começam desligados.
- SDK, permissão, coleta de dados ou serviço novo exige rever `docs/privacidade.html` e o formulário de segurança dos dados da loja **antes** de publicar. Avise o dono.
- Fatos sobre abelhas, plantas e bichos precisam ser verdadeiros. Confira numa fonte antes de escrever.

### Textos
- Todo texto novo sai em **três idiomas**, na ordem `[pt, en, es]`. Sem texto solto no código: use `t('chave')` ou `nm(objeto)`.
- Pouco texto, frases curtas, tom carinhoso. Ícone ajuda quem não lê.
- Plural: `{n:vez|vezes}`.

### Interface
- Telas fecham só no X. Compra pede dois toques. Se falta moeda, a tela mostra quanto falta.
- Alvo de toque com pelo menos 44 px. Confira em 360 x 720.
- Conteúdo que vem de dados e entra em HTML passa por `esc()`.

### Desempenho
- Peça 3D que não se mexe passa por `bake()`. Reaproveite geometrias e materiais (`BOX`, `SPH`, `CYL`, `M()`), não crie dentro do `frame()`.
- Para esconder algo, use `visible=false`. Só zerar a escala continua gastando desenho.

### Build e Android
- `scripts/build-web.js` procura **trechos exatos** do `index.html`: a tag do Three.js, `const tsv=()=>st.fast===false?6:1;`, `<label class="fast">` e `<label class="tst">`. Se mudar um, mude o outro.
- Não remova a regra do `RoomDatabase` em `android/app/proguard-rules.pro`. Sem ela, a versão da loja fecha ao abrir, e a de teste não mostra o erro.
- Não edite `www/` nem os arquivos copiados para `android/app/src/main/assets/`: são gerados.
- Nunca coloque chave de assinatura, senha ou dado pessoal no repositório. Ele é **público**.

### Site
- Tudo em `docs/` vai para a internet. Documentação interna fica em `documentacao/` e `specs/`.
- Não mude os endereços `privacidade.html`, `termos.html`, `baixar.html` e `app-ads.txt`: a loja, o AdMob e o botão de compartilhar dependem deles.

## Como trabalhar

1. Leia a spec do sistema em [`specs/`](specs/README.md). Mudança grande ganha uma spec nova, feita com o [modelo](specs/_modelo.md).
2. Trabalhe em uma branch e abra pull request.
3. Siga o estilo do código: compacto, nomes curtos, comentários em português dizendo o porquê.
4. Rode `npm test` e `npm run build`, abra o jogo e confira a tela nos três idiomas quando houver texto novo.
5. Atualize a spec e a documentação no mesmo pull request.

### Antes do merge
- [ ] `npm test` e `npm run build` passam e o jogo abre sem erro no console
- [ ] Save antigo e jogo novo funcionam
- [ ] Textos nos três idiomas
- [ ] Tela conferida em 360 x 720
- [ ] Se mexeu em plugin, Gradle ou ProGuard: versão de **release** aberta no emulador, não só a de teste

**Merge na `main` publica:** gera um APK de teste, um pacote `1.0.N` para a loja e atualiza o site. O pacote não vai sozinho para a Google Play. **Enviar para produção precisa do ok do dono**, a cada versão.

## Leitura por assunto

- [Arquitetura](documentacao/01-arquitetura.md) · [Save](documentacao/02-save.md) · [Adicionar conteúdo](documentacao/03-como-adicionar-conteudo.md)
- [Build e publicação](documentacao/04-build-e-publicacao.md) · [Testes](documentacao/05-testes.md)
- [Design e regras](documentacao/06-design-e-regras.md) · [Histórico](documentacao/07-historico.md)
- [Specs](specs/README.md) · [Lista de ideias](specs/backlog.md)
