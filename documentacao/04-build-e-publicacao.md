# 04. Build e publicação

## O que acontece a cada merge na `main`

O GitHub Actions (`.github/workflows/android.yml`) faz duas coisas, com o número da execução **N**:

| Saída | Anúncios | Onde aparece |
|---|---|---|
| APK de teste | De teste | [Releases](https://github.com/sobreirami/colmeia-feliz/releases), como `teste-N` |
| AAB `1.0.N` | Reais | Aba Actions, artefato `colmeia-feliz-aab-playstore` |

Ao mesmo tempo, o GitHub Pages publica o que estiver em `docs/`. Mudança só de texto também gera uma versão, e isso não atrapalha: os números só precisam crescer. O workflow pode ser rodado à mão pela aba Actions.

**Nada vai sozinho para a Google Play.**

## Lançar na Google Play

1. Teste o que mudou no APK `teste-N`, num celular.
2. Se mexeu em plugin, Gradle, ProGuard ou SDK, **abra a versão de release num emulador ou aparelho**. O APK de teste não passa pelo R8 e não mostra esse tipo de falha.
3. Peça o ok do dono do projeto.
4. No Play Console: Produção, Criar nova versão, enviar o AAB, escrever as novidades nos três idiomas, revisar e enviar.
5. O Google revisa. Com a publicação gerenciada desligada, a versão entra no ar assim que for aprovada.
6. Anote em [07-historico.md](07-historico.md).

Para testar um AAB, use o [bundletool](https://github.com/google/bundletool/releases): `build-apks --mode=universal` gera um APK que instala no emulador.

Quem instalou pela loja não consegue instalar o APK de teste por cima, porque o Google assina a versão da loja com outra chave. Desinstalar apaga o sítio, então use outro aparelho ou um emulador para os testes.

## Segredos

Ficam em Settings, Secrets and variables, Actions. Nunca no código nem na documentação.

| Nome | Para quê |
|---|---|
| `KEYSTORE_BASE64` | Chave de envio, em base64 |
| `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD` | Uso da chave |

Guarde uma cópia da chave fora do GitHub. Sem os segredos, o build ainda gera o APK de teste, com assinatura comum, e pula o AAB.

## Variáveis do build

| Variável | Usada por | Padrão |
|---|---|---|
| `AD_UNIT_ID` | `build-web.js` | Bloco premiado real |
| `AD_TEST=1` | `build-web.js` | Desligado |
| `ADMOB_APP_ID` | Gradle | Aplicativo real |
| `VERSION_CODE`, `VERSION_NAME` | Gradle | 1 e 1.0.0 |
| `KEYSTORE_FILE` | Gradle | Sem assinatura própria |

Em máquina de desenvolvimento, use sempre os anúncios de teste. Clicar nos reais pode suspender a conta do AdMob.

## Android

- Versão mínima: Android 8 (SDK 26). Alvo e compilação: SDK 37, em `android/variables.gradle`.
- Java 21 e Node 24.
- O manifesto remove o ID de publicidade e o alarme exato. Não os traga de volta: são coerentes com o que foi declarado à loja.
- `proguard-rules.pro` mantém os construtores do Room. Veja o porquê no [histórico](07-historico.md).

## Ficha da loja

Textos nos três idiomas e respostas dos formulários: [`store/textos-da-loja.md`](../store/textos-da-loja.md). Imagens: `docs/loja/`, também usadas no README.

Para refazer as capturas depois de uma mudança visual grande:

```bash
npm ci
node testes/loja/loja.js pt 3 /tmp/capturas/pt final   # repita com en e es
```

O ícone e a arte nascem de código: `node scripts/make-icon.js`, `npx @capacitor/assets generate --android` e `node scripts/make-feature.js`. Confira onde os arquivos foram gravados e copie para `store/` e `docs/loja/`.

## Site

`docs/` é publicado em [colmeiafeliz.com.br](https://colmeiafeliz.com.br).

| Arquivo | Quem depende dele |
|---|---|
| `privacidade.html`, `termos.html` | Ficha da loja |
| `app-ads.txt` | AdMob, para confirmar o dono do aplicativo |
| `baixar.html` | Link do botão de compartilhar, inclusive em versões já instaladas |
| `CNAME` | O domínio |

`index.html` e `baixar.html` são cópias iguais. Mudou um, mude o outro.

## O que exige rever a política e os formulários da loja

Novo SDK, nova permissão, qualquer dado enviado para fora do aparelho, conta, compra, outro formato de anúncio, nuvem ou recurso entre jogadores. Atualize `privacidade.html`, a seção de segurança dos dados e, se for o caso, a classificação, **antes** de enviar a versão.
