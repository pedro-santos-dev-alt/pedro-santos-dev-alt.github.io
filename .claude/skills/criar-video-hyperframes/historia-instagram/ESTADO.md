# História do Instagram do portefólio

Estado a 31 de dezembro de 2026: **em pausa**. O Pedro aprovou as cenas da primeira versão, mas pediu para só retomar o vídeo quando acabar as alterações ao site. Não avances sem ele dizer que já acabou.

## Escolhas aceites pelo Pedro

- Vertical 1080×1920, 15 segundos, para Stories, em português
- Música original e efeitos, feitos em código
- Site em versão de telemóvel
- Ritmo intermédio, a acelerar nos projetos
- Fim: "vê o meu portefólio" e `pedro-santos-dev-alt.github.io`

## Cenas

1. A fotografia, com "o meu portefólio está online"
2. O site num telemóvel
3. Os quatro projetos: Lume, ClipLite, café e gestão de stock
4. Os números da página de projetos
5. O link

Frases escritas ou adaptadas pelo Claude, que não vêm do site: "o meu portefólio está online", "vê o meu portefólio", "Cada bola é um dia livre", "Avisa quando há pouco stock" e a etiqueta "pouco stock".

## O que falta

1. Voltar a capturar o site. Depois da primeira versão, o primeiro ecrã ganhou uma frase e o botão "Quem sou eu", surgiu a carta de apresentação e a gestão de stock passou a usar capturas reais (`images/projetos/oficina.webp`).
2. Atualizar as cenas que mudaram e mostrar a folha de contacto ao Pedro.
3. Só depois da aprovação, fazer o vídeo final a 60 fps e uma cópia com menos de 20 MB.
4. O som está a -14 LUFS, mas o Claude não o consegue ouvir: pedir ao Pedro que o ouça.

Ao publicar, um vídeo não tem links clicáveis: o Pedro tem de juntar o autocolante "Link" do Instagram.

## Ficheiros

- `gen.py` gera o `index.html` da composição e `som.py` gera a música e os efeitos. São o código da primeira versão.
- `package.json` fixa a versão do HyperFrames que foi usada (0.10.84).
- Não correm sozinhos: faltam as imagens em `assets/`. O projeto completo (`video-fonte.tar.gz`), o rascunho com som e a folha de contacto estão nos ficheiros do projeto no Claude, na pasta `historia-instagram/`, e não neste repositório.
- As skills do HyperFrames não foram copiadas, porque são muitos ficheiros e têm de acompanhar a versão da ferramenta. Instalam-se com o comando do ponto 2.4 do guia. As usadas vinham do commit `b091a57` de `heygen-com/hyperframes`.
