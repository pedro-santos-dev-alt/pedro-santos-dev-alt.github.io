---
name: criar-video-hyperframes
description: Guia do Pedro para criar vídeos de apresentação com HyperFrames (Stories, Reels, TikTok, YouTube). Usar quando ele pedir um vídeo ou quiser retomar a história do Instagram do portefólio.
---

> Guia escrito pelo Pedro, copiado sem alterações a partir da linha "Criar um vídeo". O que foi decidido para a história do Instagram, e como a retomar, está em [historia-instagram/ESTADO.md](historia-instagram/ESTADO.md).

# Criar um vídeo de apresentação com HyperFrames

Claude: este ficheiro é o meu pedido. Prepara as ferramentas, faz-me as perguntas que faltarem e cria o vídeo. Trabalha em português de Portugal. O meu computador é Windows, por isso usa comandos de PowerShell.

## 1. O meu pedido

Preenche o que souberes. O que ficar entre [ ] pergunta-me numa só mensagem, antes de começares. Não inventes respostas.

- Produto ou projeto: [nome e uma frase a explicar o que é]
- Site: [link, ou "não tenho"]
- Pasta com ficheiros (logótipo, imagens, música): [caminho, ou "não tenho"]
- Onde vou publicar: [Reels/TikTok, YouTube, feed]
- Formato: [vertical 1080x1920, horizontal 1920x1080 ou quadrado 1080x1080]
- Duração: [segundos]
- O que tem de aparecer: [secções ou funcionalidades, por ordem]
- Versões a mostrar: [telemóvel, computador ou as duas lado a lado]
- Som: [música e efeitos, só efeitos, a minha voz (ficheiro) ou sem som]
- Ritmo: [calmo, intermédio ou rápido]
- Fim do vídeo: [frase e link]
- Língua do texto no ecrã: [português de Portugal]

## 2. Preparar as ferramentas

Verifica primeiro o que já existe e instala só o que faltar.

1. Confirma o Node 22 ou superior (`node -v`) e o ffmpeg (`ffmpeg -version`). Se faltarem:
   - `winget install --id OpenJS.NodeJS.LTS -e`
   - `winget install --id Gyan.FFmpeg -e`
   - Depois de instalar, o PATH só é atualizado num terminal novo.
2. Cria a pasta do vídeo dentro deste projeto e entra nela:
   - `npx hyperframes init video --non-interactive --skip-skills`
   - `cd video`
3. Instala o Playwright, para capturar o site:
   - `npm i -D playwright`
   - `npx playwright install chromium`
4. Instala as skills do HyperFrames nesta pasta:
   - `npx skills add heygen-com/hyperframes --agent claude-code --skill '*' --yes`
5. Corre `npx hyperframes doctor`. Os avisos opcionais (Docker, whisper, voz e música locais) podem ficar.
6. Acrescenta a secção 3 deste ficheiro ao fim do `CLAUDE.md` que o `init` criou.
7. Lê `.claude/skills/hyperframes/SKILL.md` antes de escreveres a animação. Se a skill não aparecer na tua lista, lê o ficheiro diretamente.

## 3. Regras do vídeo

### Técnica
- Uma composição HyperFrames com uma única timeline GSAP em pausa. O mesmo instante tem de dar sempre a mesma imagem.
- Sem transições CSS, `setTimeout`, `requestAnimationFrame` ou `Math.random`. Ruído só com semente fixa.
- Corre `npx hyperframes check` antes de cada render e corrige todos os erros.

### Imagem
- Mostra o produto verdadeiro: capturas reais do site, logótipo, cores e tipo de letra originais. Não redesenhes a interface de memória.
- Captura em alta resolução (2x no computador, 3x no telemóvel) e esconde botões flutuantes que tapem conteúdo.
- Para mostrar o site a ser usado, captura o estado real depois de cada clique e troca a imagem no momento em que o cursor clica.
- O texto do site tem de se ler num telemóvel: aproxima a câmara ou faz saltar recortes da interface para o ecrã em grande.
- Acontece algo novo a cada 2 a 4 segundos. Nenhum ecrã vazio entre secções.
- O primeiro frame já tem uma frase forte.
- Evita: título centrado sobre gradiente, tudo a aparecer em fade, brilhos e partículas genéricas.
- Um tipo de letra para títulos, um para a interface e uma só cor de destaque.
- Em vertical, mantém o texto importante entre os 288 e os 1248 px de altura, porque as aplicações tapam o resto.

### Texto
- Usa as frases do site ou as que eu te der. Diz-me quais escreveste tu.
- Legendas grandes, palavra a palavra, com destaque na palavra atual e tempo suficiente para ler.

### Som
- Música original feita em código a 120 BPM, a não ser que eu dê uma faixa.
- Efeitos (whoosh, pop, clique) no momento exato da ação, entre -18 e -22 dB, abaixo da voz ou da música.
- Volume final de -14 LUFS, medido no ficheiro.

## 4. Como trabalhar

1. Faz-me as perguntas da secção 1 que faltarem.
2. Captura o site e diz-me o que encontraste e o que falta.
3. Monta o vídeo e gera uma folha de contacto com um frame por cena (`npx hyperframes snapshot --at 1,3,5`).
4. Avalia-a de 1 a 10 em: início, leitura no telemóvel, movimento, variedade, fidelidade à marca e som. Corrige os três piores pontos até tudo ter 8 ou mais.
5. Mostra-me a folha de contacto e espera pela minha aprovação.
6. Renderiza com `npx hyperframes render --quality high --fps 60 --output video_final.mp4`.
7. Verifica o ficheiro: duração, resolução, frames pretos ou parados e volume.
8. Entrega o `video_final.mp4` e uma cópia com menos de 20 MB para enviar por mensagem.
9. Abre o link que aparece no fim do vídeo e confirma que o site está acessível ao público.
