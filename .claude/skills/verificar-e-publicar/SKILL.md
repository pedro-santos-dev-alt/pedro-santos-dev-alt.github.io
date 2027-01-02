---
name: verificar-e-publicar
description: Verificar o site do portefólio e levá-lo até à publicação, com branch, pull request, merge e confirmação no GitHub Pages. Usar no fim de qualquer alteração ao site ou quando o Pedro disser "faz o merge".
---

# Verificar e publicar

## Verificar

Na raiz do repositório:

```bash
node .claude/skills/verificar-e-publicar/scripts/verificar.mjs /tmp/capturas
```

O script abre as quatro páginas a 1440, 1000 e 390 px e procura erros de JavaScript, ficheiros em falta, scroll horizontal e totais errados no dashboard. Também lista os textos que ficam iguais em inglês: nomes próprios e termos técnicos são normais, frases em português não.

Corre com movimento reduzido, por isso não avalia as animações. Conforme o que mudou, ver também à mão:

- As capturas geradas, uma a uma.
- Início: avançar e recuar entre fotografia, carta e projetos, com a roda do rato, o teclado e o toque.
- Dashboard: filtros, escolha de projeto e botão das capturas.
- Carta a 360 px e em janelas baixas, onde o texto desliza.

O Chromium do ambiente do Claude não tem placa gráfica: não serve para avaliar a fluidez nem defeitos próprios de telemóveis. Dizer ao Pedro o que não foi testado.

## Abrir o pull request

1. Trabalhar num branch, nunca diretamente na `main`.
2. Confirmar que não entram dados privados: o repositório é público.
3. Explicar no pull request o que muda e o que não foi testado, em português.
4. Mostrar imagens do resultado ao Pedro e esperar.

## Publicar

1. Fazer merge só quando o Pedro o pedir.
2. Confirmar que a execução "pages build and deployment" desse commit acabou com sucesso.
3. Confirmar que <https://pedro-santos-dev-alt.github.io/> mostra a alteração. Se o Pedro ainda vir a versão antiga, pedir-lhe Ctrl+F5.
