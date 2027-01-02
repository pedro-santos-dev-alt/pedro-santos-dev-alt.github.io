# Portefólio de Pedro Teixeira Santos

Site pessoal em <https://pedro-santos-dev-alt.github.io/>, para quem contrata ou queira trabalhar com o Pedro: mostra quem é, os projetos, o percurso e o contacto. O Pedro é programador e técnico de informática em Chaves, focado em desenvolvimento web e em ferramentas em Rust.

**Este repositório é público.** Não escrevas aqui, nem em commits ou pull requests, palavras-passe, chaves, dados de clientes ou dados pessoais que o site não mostre. Os pendentes que não devem ser públicos tratam-se em conversa com o Pedro.

## Ler quando for preciso

- [docs/design.md](docs/design.md): cores, tipos de letra, componentes, tom dos textos e shaders. Ler antes de mexer no visual ou nos textos.
- [docs/decisoes.md](docs/decisoes.md): o que foi decidido e porquê. Ler antes de propor mudanças de fundo.
- [docs/skills.md](docs/skills.md): de onde vêm as skills de `.claude/skills/` e como usá-las aqui.

## Tecnologias

HTML, CSS e JavaScript simples, sem frameworks, dependências nem compilação. O fundo e a página inicial usam shaders em WebGL2. O formulário de contacto usa o FormSubmit. O site é publicado pelo GitHub Pages.

## Estrutura

| Ficheiro | Para que serve |
| --- | --- |
| `index.html` + `home.js` | Início em três momentos: fotografia, carta de apresentação (`#apresentacao`) e projetos num portátil (`#projetos`) |
| `portfolio.html` + `dashboard.js` | Página de projetos em formato dashboard, com filtros, commits por mês e linguagens |
| `resume.html` | Percurso académico, estágios, competências, certificações e idiomas |
| `contact.html` | Contactos e formulário |
| `script.js` | Comum a todas: dicionário PT → EN, botão de idioma e lista `projects` da página inicial |
| `shaders.js` | `createScene` (início) e `createBackdrop` (fundo das outras páginas) |
| `backdrop.js` | Liga o fundo animado nas outras três páginas |
| `style.css` | Todos os estilos; cores e medidas comuns em `:root` |
| `images/projetos/` | Imagem de cada projeto: `nome.webp` (1600×1000) e `nome-m.webp` (640×400) |
| `fonts/` | Tipos de letra, servidos pelo próprio site |
| `nome-do-cafe/` | Demonstração já compilada de outro repositório, `site-eventos-cafe`. Não editar aqui |
| `_config.yml` | Impede o GitHub Pages de publicar este ficheiro e `docs/` como páginas |

## Correr, testar e publicar

```bash
python3 -m http.server 8000   # abrir http://localhost:8000 (com file:// os módulos não carregam)
node .claude/skills/verificar-e-publicar/scripts/verificar.mjs   # precisa do Playwright
```

Não há testes unitários. Publica-se ao fazer merge para `main`: o GitHub Pages atualiza o site sozinho. Seguir a skill `verificar-e-publicar`. Para juntar, trocar ou atualizar projetos, seguir `atualizar-projetos`.

## Convenções de código

- Sem bibliotecas nem passo de compilação. JavaScript moderno, indentação de 2 espaços, comentários curtos em português.
- O HTML está em português de Portugal. Cada texto visível novo, `alt`, `aria-label` ou `title` precisa de uma entrada em `english`, no `script.js`, com a frase **exatamente** igual à do HTML. Se não bater certo, fica em português sem dar erro.
- O menu, o cartão e o rodapé estão repetidos nas páginas: uma alteração tem de ser feita em todas.
- Os dados de cada projeto repetem-se em vários sítios do `portfolio.html` e no `script.js`. O script de verificação confirma os totais.
- Respeitar `prefers-reduced-motion` e manter o site utilizável sem WebGL2 (classe `no-gl`).
- No ruído dos shaders, usar contas com inteiros (ver `hash` em `shaders.js`). Com vírgula flutuante, o fundo aparecia partido no telemóvel.

## Como o Pedro gosta de trabalhar

- Responder em português de Portugal, de forma direta.
- Não inventar. Se faltar contexto, perguntar. Textos, números e tecnologias vêm dos repositórios ou do que ele disse.
- Trabalhar num branch e abrir um pull request. **Só fazer merge quando ele o pedir**, por exemplo com "faz o merge". Depois, confirmar que o site foi publicado.
- Mostrar imagens do resultado e dizer o que não foi testado.
- Ser honesto sobre a experiência dele: ainda não trabalhou numa empresa de programação e os projetos são pessoais.
- Não pôr o número de telefone no site.
- Nos projetos, preferir capturas reais quando existirem. Mostrar só os que ele escolheu.
- Não retomar o vídeo do Instagram sem ele dizer que acabou as alterações ao site.

## Problemas conhecidos

- Os números da página de projetos são fixos, com data de 31 dez. 2026, e a tabela de commits acaba em dezembro de 2026. Para incluir 2027 é preciso acrescentar colunas.
- Sem uso no site: `images/gestao-stocks.png`, `images/gestao-stocks.webp`, `images/projetos/stock.webp`, `images/projetos/stock-m.webp`, `images/avatar.png` e `images/avatar.webp`.
- Não há registo de testes em Safari, em Firefox nem do envio do formulário.
- O fundo foi confirmado pelo Pedro no telemóvel. A carta de apresentação só foi testada em tamanhos simulados.
- Uma publicação antiga (30 dez. 2026) ficou presa na fila do GitHub Actions e não aceitou ser cancelada. Se o site voltar ao aspeto anterior, publicar de novo a `main`.
- Os originais das ilustrações do Lume e do ClipLite, feitas em Blender, e o processo que gerou `images/pedro-luz.webp` não estão guardados. Só existem os ficheiros finais.

## Próximos passos, por confirmar com o Pedro

- Dizer na carta que tipo de trabalho procura. Por agora diz só "Se tens uma oportunidade ou um projeto, fala comigo."
- Decidir se PostgreSQL continua nas competências: a gestão de stock passou a usar SQLite.
- Voltar a pôr os botões do CV, se ele enviar o PDF.
- Juntar capturas reais do Lume e do ClipLite, se ele as enviar.
- Terminar a história do Instagram: ver a skill `criar-video-hyperframes`.
