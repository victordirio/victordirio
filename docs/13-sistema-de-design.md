# 13. Sistema de Design

## Cores

### Tema claro

| Papel                 | HEX       | Utilização                                 |
| --------------------- | --------- | ------------------------------------------ |
| Fundo principal       | `#F7F8F5` | Fundo da página                            |
| Superfície            | `#FFFFFF` | Cabeçalhos, elementos elevados e projectos |
| Superfície secundária | `#EEF1EC` | Blocos técnicos e estados suaves           |
| Texto principal       | `#18201D` | Títulos e conteúdo                         |
| Texto secundário      | `#5D6963` | Metadados e textos auxiliares              |
| Destaque              | `#2F6B50` | Links, botões e selecção                   |
| Destaque hover        | `#245641` | Hover de elementos principais              |
| Destaque suave        | `#DCEADF` | Fundos seleccionados e etiquetas           |
| Borda                 | `#D7DDD8` | Separadores e contornos                    |
| Focus                 | `#1769AA` | Foco visível no teclado                    |
| Erro                  | `#B42318` | Validação e estados críticos               |
| Sucesso               | `#237A4B` | Confirmações                               |
| Aviso                 | `#9A6700` | Alertas moderados                          |

### Tema escuro recomendado

| Papel            | HEX       |
| ---------------- | --------- |
| Fundo            | `#111512` |
| Superfície       | `#19201C` |
| Texto principal  | `#F1F4F1` |
| Texto secundário | `#ADB7B1` |
| Destaque         | `#79C79A` |
| Destaque hover   | `#98D7B1` |
| Borda            | `#303B34` |

O tema escuro será implementado apenas após aprovação. A cor de texto secundária e os estados devem manter contraste WCAG.

## Tipografia

### Família principal

`DM Sans`, pesos 400, 500, 600 e 700.

### Família técnica

`IBM Plex Mono`, pesos 400 e 500.

Não se recomenda uma terceira família.

| Elemento     | Tamanho desktop | Tamanho mobile | Altura de linha | Peso |
| ------------ | --------------: | -------------: | --------------: | ---- |
| H1           |           64 px |          42 px |            1.05 | 700  |
| H2           |           44 px |          32 px |            1.12 | 700  |
| H3           |           28 px |          22 px |            1.20 | 600  |
| Corpo grande |           20 px |          18 px |            1.55 | 400  |
| Corpo        |           16 px |          16 px |            1.65 | 400  |
| Metadados    |           13 px |          13 px |            1.50 | 500  |

Títulos não devem ultrapassar 24 caracteres por linha em layouts largos. Texto corrido deve manter aproximadamente 45–75 caracteres por linha.

## Espaçamento

Escala base de 4 px:

`4, 8, 12, 16, 24, 32, 48, 64, 96, 128`.

- Conteúdo máximo: `1120 px`.
- Margem mobile: `20 px`.
- Margem tablet: `32 px`.
- Margem desktop: `48 px`.
- Secções: `96 px` desktop e `64 px` mobile.
- Gaps principais: `32 px`.
- Gaps internos: `12–24 px`.

## Grid e composição

- Desktop: 12 colunas.
- Tablet: 8 colunas.
- Mobile: 4 colunas.
- Gutter desktop: `24 px`.
- Gutter tablet: `20 px`.
- Gutter mobile: `16 px`.

## Raios

- Pequeno: `6 px`.
- Médio: `12 px`.
- Grande: `18 px`.
- Circular: `999 px` para tags e avatares.

Sombras são opcionais e devem ser muito leves. Não usar sombras profundas como elemento decorativo.

## Componentes

### Botões

- Primário: fundo destaque, texto branco ou `#FFFFFF`, altura mínima `48 px`, raio `8 px`.
- Secundário: fundo transparente, borda `#D7DDD8`, texto principal.
- Texto: sem superfície, sublinhado no hover.
- Estados: hover escurece ou clareia a cor; focus usa contorno azul de `3 px`.
- Desativado: opacidade `0.55` e cursor não permitido.

### Links

- Cor verde de destaque.
- Sublinhado fino no hover ou permanência em texto secundário.
- Focus com contorno visível.

### Navegação

- Desktop: horizontal e compacta.
- Mobile: menu abre com um botão com nome acessível.
- Secção ativa: indicador em texto mais pesado e linha curta.

### Cards de projectos

- Preferir secções em linha.
- Quando usados, raio `12 px`, borda suave e sem sombra forte.
- Imagem no topo ou lateral.
- Título, resumo, tecnologias, estado e links.
- Nunca mostrar tecnologias como lista visual mais importante do que o problema resolvido.

### Etiquetas

- Fundo `#EEF1EC`.
- Texto secundário.
- Raio `999 px`.
- Padding `6 px 10 px`.
- Fonte mono `12 px`.

### Elementos de contacto

- Links completos e identificados.
- E-mail, GitHub e LinkedIn com rótulos visuais e acessíveis.
- Não mostrar dados não confirmados.

### Apresentação

- Identificação profissional clara.
- Texto curto sem frases genéricas.
- Uma ou duas chamadas para acção.
- Imagem ou monograma apenas quando houver conteúdo confirmado.
