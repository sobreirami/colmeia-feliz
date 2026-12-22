# 07. Histórico

| Quando (2026) | O que |
|---|---|
| 10 a 12/12 | Protótipo jogável v1 a v8, com teste em celular desde o começo |
| 11/12 | Projeto Android, AdMob infantil, build no GitHub |
| 13 e 14/12 | Ajudantes, Correio, compartilhar, site e política |
| 14/12 | Documento de design 2.0, com 12 decisões aprovadas |
| 15/12 | [PR 1](https://github.com/sobreirami/colmeia-feliz/pull/1): fases 1 a 5 (economia, ilhas grandes, Vila, seis biomas, castelo) |
| 15/12 | [PR 2](https://github.com/sobreirami/colmeia-feliz/pull/2) a [PR 4](https://github.com/sobreirami/colmeia-feliz/pull/4): toque, missões e correções dos testes com crianças simuladas |
| 15/12 | [PR 5](https://github.com/sobreirami/colmeia-feliz/pull/5): capturas e textos novos da loja |
| 19/12 | Google recusa a 1.0.40, que fechava ao abrir. Corrigido no mesmo dia |
| 22/12 | **1.0.45 no ar** na Google Play. [PR 6](https://github.com/sobreirami/colmeia-feliz/pull/6): site aponta só para a loja |
| 22/12 | [PR 7](https://github.com/sobreirami/colmeia-feliz/pull/7): README, CLAUDE.md, documentação, specs e testes entram no repositório |
| 22/12 | Festas do calendário: Ano Novo, Carnaval, Folclore e Primavera, decoração automática no sítio inteiro, e limite de 5 vídeos para o jogo todo |

## Erros que ensinaram algo

### A versão da loja fechava ao abrir (1.0.40)
O R8, que encolhe o código só na versão de release, removeu o construtor do banco de dados do WorkManager, usado pelo SDK de anúncios. O APK de teste funcionava, porque não passa pelo R8. A correção é a regra do `RoomDatabase` em `proguard-rules.pro`.
**Lição:** mexeu em dependência ou build, abra a versão de release antes de enviar.

### Potes sem fim
No protótipo, chegaram a sobrar mais de 1.600 potes, porque a venda gastava sempre o mel europeu primeiro. Vieram a despensa com limite, a venda do tipo que mais sobra e as oficinas.
**Lição:** todo item produzido precisa de um destino.

### Reinstalar apagava o jogo salvo
Cada APK de teste saía com uma assinatura diferente, e era preciso desinstalar. Agora todos usam a mesma chave.

### Celular quente
O jogo desenhava cada pecinha em separado. Juntar as peças com `bake()` cortou as chamadas de desenho em cerca de 6 vezes, e o limite de 30 quadros por segundo reduziu o consumo.

## Estado em 22/12/2026

- Aplicativo publicado, versão 1.0.45.
- AdMob **aprovado** em 22/12. É normal levar um tempo até os anúncios aparecerem sempre.
- Preparado para a próxima versão: 9 festas no calendário, 12 enfeites novos, decoração automática no sítio inteiro, e o limite de 5 vídeos valendo para o jogo todo.
- Num teste da 1.0.45, em emulador sobrecarregado, o motor de páginas do Android fechou uma vez. Não se repetiu em 13 aberturas. Vale acompanhar os Android vitals no Play Console.
