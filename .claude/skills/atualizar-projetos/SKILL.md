---
name: atualizar-projetos
description: Juntar, trocar, atualizar ou remover projetos do portefólio (página inicial e dashboard), com dados reais dos repositórios. Usar quando o Pedro pedir para mexer nos projetos mostrados ou atualizar commits e linguagens.
---

# Atualizar projetos

## 1. Recolher os dados

Ler o repositório do projeto: README, código e histórico. Não inventar nada; o que não estiver lá, perguntar.

- Nome, o que faz, estado ou versão, equipa e três tecnologias principais.
- Commits no total e por mês. Nos trabalhos de grupo, contam também os dos colegas.
- Linhas de código por linguagem, sem linhas vazias. Não contar ficheiros gerados nem o site de divulgação do projeto.
- Confirmar que o repositório é público. Se for privado, "Abrir repositório" dá erro 404 a quem visita: pedir ao Pedro para mudar a visibilidade antes do merge. Antes disso, procurar palavras-passe, chaves e dados de clientes no código e no histórico.

## 2. Preparar as imagens

- Preferir capturas reais do próprio repositório ou site. Uma ilustração só serve quando não existirem.
- Imagem principal: `images/projetos/nome.webp`, 1600×1000. Miniatura: `images/projetos/nome-m.webp`, 640×400.
- As capturas completas ficam em `images/`, em WebP. Confirmar que não mostram dados reais de pessoas.

## 3. Alterar todos os sítios

Em `portfolio.html`, com o mesmo `id` curto em todo o lado:

1. `<article class="detail" id="d-ID">`: texto, pontos, commits, atividade, equipa e ligações. Só o primeiro fica sem `hidden`.
2. Capturas reais: `<img class="real" ... hidden>` depois da `.art`, mais o botão `.swap`. O botão percorre-as todas.
3. `<li class="project">` na galeria, com `data-id`, `data-category` (`web` ou `apps`), `data-langs` (`Linguagem:linhas`, separadas por espaços) e `data-commits`.
4. Linha da tabela "Commits por mês", com os mesmos atributos. Os níveis de cor `data-l` estão em `docs/design.md`.
5. Painel de linguagens: somar as linhas de todos os projetos, ordenar da maior para a menor e pôr em `--w` a fração da maior.
6. Totais no topo e data em "Dados dos repositórios a ...".

Se entrar um mês novo, acrescentar a coluna em todas as linhas e mudar os `colspan` dos anos. No `style.css`, mudar também o `repeat(20, ...)` e as regras `[colspan="..."]` da versão de telemóvel.

Em `script.js`:

7. Entrada em `projects`, pela mesma ordem: `image`, `title`, `rows` (três tecnologias), `summary` (o mesmo texto do dashboard) e `url`.
8. Tradução de cada texto novo em `english`, incluindo os `alt`. Apagar as que deixaram de ser usadas.

Se mudar o número de projetos, ver se a galeria ainda fica bem (`.gallery ul`, quatro colunas).

## 4. Ao remover

Tirar o projeto de todos os sítios acima e as imagens que mais nenhuma página usa. Sai só do site: nunca apagar nem alterar o repositório do projeto.

## 5. Acabar

Seguir a skill `verificar-e-publicar`. Ver também se o projeto é mencionado em `index.html` ou `resume.html`.
