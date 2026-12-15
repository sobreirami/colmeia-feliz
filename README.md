# Colmeia Feliz – app Android

- `web/index.html`: o jogo (mesmo arquivo do protótipo).
- `web/js/`: dados e textos que o jogo carrega antes do `index.html`: `dados2.js` (ilhas, pontes, expansões dentro de cada ilha e os enfeites que vêm com ela), `enfeites.js` (loja de enfeites), `vila.js` (Vila, museu, estações) e `mundos.js` (os seis biomas, abelhas, plantas e bichos de cada um).
- `npm run build`: gera `www/` com Three.js local e tempos de lançamento (sem "modo rápido").
- `npx cap sync android`: copia para o projeto Android (precisa Node 24+).
- `node scripts/make-icon.js` + `npx @capacitor/assets generate --android`: ícone e splash.
- `.github/workflows/android.yml`: a cada push na `main`, gera o APK de teste (aba Actions → artefato `colmeia-feliz-apk-teste`). Com os secrets `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`, também gera o AAB assinado para a Play Store.
- `docs/index.html`: política de privacidade (GitHub Pages).
