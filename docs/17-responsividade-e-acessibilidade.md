# 17. Responsividade e acessibilidade

## Breakpoints

| Nome           |        Largura | Alterações                                    |
| -------------- | -------------: | --------------------------------------------- |
| Mobile pequeno |   até `479 px` | Uma coluna, menu compactado, botões largos    |
| Mobile         |   `480–767 px` | Uma coluna, projectos empilhados              |
| Tablet         |  `768–1023 px` | Grelha de 8 colunas, duas colunas de conteúdo |
| Laptop         | `1024–1279 px` | Grelha de 12 colunas, header horizontal       |
| Desktop        | `1280–1535 px` | Conteúdo máximo de `1120 px`                  |
| Grande         |     `1536 px+` | Conteúdo máximo permanece centrado            |

## Comportamento por dimensão

### Mobile

- Menu fechado por padrão.
- Botões ocupam largura disponível quando relevantes.
- Textos não devem exigir scroll horizontal.
- Títulos até `42 px`.
- Imagens com largura total.

### Tablet

- Navegação horizontal até haver falta de espaço.
- Competências em duas colunas.
- Projectos podem usar imagem lateral curta.

### Laptop e desktop

- Conteúdo centralizado com largura máxima.
- Navegação completa.
- Projectos em linhas ou grelha dois por dois.
- Percurso dividido em colunas.

## Semântica

- Um único `h1`.
- Ordem correta de `h2` e `h3`.
- Header, main, nav, sections e footer.
- Links com propósito claro.
- Botões usados para ações e links usados para navegação.

## Teclado

- Todos os elementos interactivos alcançáveis por Tab.
- Estados de foco visíveis.
- Menu mobile operável por teclado.
- Nenhum menu dependente exclusivamente de hover.
- Ordem do DOM consistente com a ordem visual.

## Contraste

- Texto normal deve atingir WCAG AA de `4.5:1`.
- Texto grande deve atingir `3:1`.
- Estados de focus devem ter contraste suficiente contra fundos adjacentes.
- Estados não podem depender apenas de cor.

## Imagens

- Texto alternativo descreve a função ou conteúdo da imagem.
- Imagens decorativas usam texto alternativo vazio.
- Capturas dos projectos devem indicar nome e propósito.
- Imagens devem ter largura e altura previstas para limitar deslocamento.

## Movimento

- Respeitar `prefers-reduced-motion`.
- Evitar animações em loop.
- Evitar efeitos ligados ao scroll.

## Zoom e acessibilidade

- Não bloquear o zoom.
- Não usar unidades fixas para o conteúdo de texto.
- Testar em `200%` de zoom.
- Testar em largura mínima sem barras horizontais.

## Validação

Na Fase 05, validar com:

- Navegação por teclado.
- Auditoria automatizada.
- Inspeção manual de foco e semântica.
- Teste de tema claro e escuro.
- Teste em Mobile, Tablet, Laptop e Desktop.
