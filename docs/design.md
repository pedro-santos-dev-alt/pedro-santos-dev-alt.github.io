# Design

A referência foi o template [Laptop Portfolio](https://motionsites.ai/design/laptop-portfolio), adaptado: roxo, shaders em vez de cena 3D e a fotografia do Pedro.

## Cores

As comuns estão em `:root`, no `style.css`.

| Nome | Valor | Uso |
| --- | --- | --- |
| `--night` | `#150a2e` | Fundo base e `theme-color` |
| `--plum` | `#2b1259` | Furos dos papéis, detalhes do cartão |
| `--violet` | `#5b2bb8` | Destaque sobre branco |
| `--lilac` | `#dccbff` | Texto secundário sobre escuro |
| `--ink` | `#0f0b18` | Texto sobre branco, botões, etiqueta ativa |
| `--muted` | `#544d63` | Notas sobre branco |
| `--paper` | `#fff` | Papéis e etiquetas |

Fora das variáveis: rosa `#ff7ad0` (projeto escolhido e marcas das listas), amarelo `#ffc63d` (estado do projeto) e `#ffd84d` (contorno do foco).

Commits por mês, pelo atributo `data-l`: `0` vazio, `1` `#46238f`, `2` `#7440dc`, `3` `#b592ff`, `4` `#ff9fdc`. Até agora: 1 a 4 commits no nível 1, 6 a 13 no nível 2, 21 a 25 no nível 3 e 57 no nível 4.

## Tipos de letra

- **Inter Tight:** texto, menu e títulos gigantes (peso 900, espaçamento negativo).
- **Anton:** títulos dos papéis e dos projetos, em maiúsculas.
- **Caveat Brush:** frases "à mão" e assinatura, com ligeira rotação.

## Componentes

- **`.tag`:** etiqueta branca do menu e dos filtros, em minúsculas; a ativa fica preta.
- **`.ticket`:** papel branco com furos nos cantos. Serve para a carta, o percurso, o contacto e os dados do projeto no início.
- **`.badge`:** cartão "DEV CARD" com fita.
- **`.panel`:** painel escuro do dashboard, com contorno quase invisível. O projeto escolhido é o único elemento dominante.
- **`.button`:** botão retangular. Preto sobre claro; branco dentro do projeto escolhido.

O site só tem um tema. O ponto de mudança principal para telemóvel é 820 px; entre 821 e 1180 px o dashboard tem ajustes próprios.

## Movimento e shaders

- `createScene` desenha tudo num só canvas: seda, luz na fotografia, nome em líquido, passagem para o portátil e troca de projetos. O HTML por cima trata do texto e dos botões.
- `layout()`, em `home.js`, mede a interface e diz aos shaders onde ficam a pessoa e o ecrã. Ao mudar tamanhos no CSS, confirmar que continuam alinhados.
- A fotografia (`images/pedro.webp`, 1020×1500, fundo transparente) tem um mapa de luz (`images/pedro-luz.webp`) com o relevo nos canais vermelho e verde e a sombra no azul. Trocar a fotografia obriga a refazer o mapa.
- O ciclo baixa a resolução quando o equipamento não acompanha.
- Com movimento reduzido não há animação. Sem WebGL2 aparecem imagens fixas.

## Textos

- Português de Portugal, na primeira pessoa quando é o Pedro a falar, e a tratar quem lê por "tu".
- Frases curtas, concretas e sem exagero. Dizer o que o projeto faz, não elogiá-lo.
- Dizer o que é demonstração, trabalho de grupo ou dado de exemplo.
- Inglês natural no dicionário `english`, não tradução à letra.
