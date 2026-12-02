# 18. Especificação visual final

Este documento reúne as decisões recomendadas para implementar o portfólio após aprovação.

## Direcção recomendada

Utilizar o **Conceito A — Editorial Minimalista** com pequenos elementos técnico-autoriais.

O resultado deve parecer profissional, claro e diferenciado sem competir com os projectos. A identidade será criada pela tipografia, ritmo editorial, precisão dos metadados e apresentação de trabalho real.

## Paleta final

| Uso              | Claro     | Escuro    |
| ---------------- | --------- | --------- |
| Fundo            | `#F7F8F5` | `#111512` |
| Superfície       | `#FFFFFF` | `#19201C` |
| Texto            | `#18201D` | `#F1F4F1` |
| Texto secundário | `#5D6963` | `#ADB7B1` |
| Destaque         | `#2F6B50` | `#79C79A` |
| Destaque hover   | `#245641` | `#98D7B1` |
| Borda            | `#D7DDD8` | `#303B34` |
| Focus            | `#1769AA` | `#6FB7ED` |

## Tipografia final

- Interface e corpo: `DM Sans`.
- Metadados e detalhes técnicos: `IBM Plex Mono`.
- Pesos: 400, 500, 600 e 700 apenas onde existirem no sistema.
- Limite de duas famílias.

## Layout final

- Conteúdo máximo de `1120 px`.
- Secções com `96 px` de separação desktop e `64 px` mobile.
- Desktop com 12 colunas.
- Tablet com 8 colunas.
- Mobile com 4 colunas.
- Base de espaçamento de `4 px`.

## Organização da página

1. Header.
2. Hero.
3. Projectos em destaque.
4. Sobre mim.
5. Competências técnicas.
6. Experiência e percurso.
7. Formação e aprendizagem.
8. Contacto.
9. Footer.

## Elementos principais

- Navegação curta.
- H1 com nome e posicionamento.
- Dois links principais no hero.
- Competências separadas por nível real.
- Projectos com contexto, contribuição e estado.
- Percurso cronológico, sem apresentação inflada.
- Contactos confirmados.
- Footer mínimo.

## Interacções finais

- Transições de `150 ms` em links e botões.
- Hover discreto em projectos.
- Menu mobile acessível.
- Tema claro/escuro opcional e aprovado separadamente.
- Entrada suave limitada ao hero.
- Movimento reduzido obrigatório.
- Sem efeitos em loop ou animações ligadas ao scroll.

## Responsividade final

- Mobile pequeno: uma coluna.
- Mobile: uma coluna.
- Tablet: até duas colunas.
- Laptop e desktop: grelhas de conteúdo completas.
- Nenhuma barra horizontal.
- Conteúdo legível em zoom de `200%`.

## Stack de implementação do design

### CSS Modules

Recomendação: **CSS Modules**.

Justificação:

- Integra-se diretamente com React.
- Permite estilos locais por componente.
- Mantém o sistema simples e legível.
- Evita depender de classes utilitárias extensas.
- Permite tokens globais em CSS e módulos locais.
- Adequa-se ao nível atual da equipa e facilita manutenção.

### Tailwind

Não recomendado nesta fase:

- Exige configuração e decisão de convenções.
- Pode aumentar dependências.
- Não resolve por si só hierarquia visual ou qualidade de conteúdo.
- Poderia aumentar velocidade futura, mas não é necessário para um portfólio pequeno.

### Lucide React

Pode ser utilizado apenas após aprovada a implementação. Os ícones devem ser consistentes e complementares ao texto.

### Framer Motion

Não recomendado como base. Qualquer movimento deve começar em CSS. Framer Motion só será considerado se interacções React exigirem mais do que transições simples.

## Decisões aplicadas na Fase 03

- Conceito Editorial Minimalista e hierarquia da página.
- Paleta clara e tipografia `DM Sans` e `IBM Plex Mono`.
- Estrutura de secções e projectos antes da apresentação extensa.
- Animações CSS discretas e respeito por movimento reduzido.
- CSS Modules para estilos.

O tema escuro permanece opcional e não foi implementado. A publicação de dados profissionais continua dependente de confirmação do proprietário.
