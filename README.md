# Portfólio de Victor Pedro

Portfólio profissional de Victor Pedro, construído com React, TypeScript e Vite. O site apresenta o seu perfil de estudante de Ciência da Computação e integra as informações confirmadas no currículo.

## Posicionamento

Victor Pedro apresenta-se como **Estudante de Ciência da Computação**. O conteúdo distingue factos verificáveis de informações que ainda dependem de confirmação.

O portfólio comunica trabalho real e evolução profissional, sem exagerar experiência ou qualificações.

## Stack

- React e TypeScript em modo estrito.
- Vite.
- CSS Modules e tokens CSS globais.
- Lucide React para ícones.
- Vitest e React Testing Library.
- ESLint e Prettier.

As transições são feitas com CSS. Framer Motion e Playwright não foram adicionados porque a interface actual não necessita de animação complexa nem de um browser test runner adicional.

## Estado da implementação

- Fase 03 implementada e validada localmente.
- O projecto académico [Qualidade do Código](https://github.com/victordirio/Qualidade_De_Codigo) é apresentado com base no repositório e no histórico público; estado e divisão de responsabilidades continuam por confirmar.
- Os projectos Aurio Burger, Oficina Tecnoluxe e Txully Creme estão documentados como pendentes de validação de autoria, contributo e fontes.
- Conteúdo biográfico, competências específicas, formação e canais de contacto ainda dependem de confirmação.
- Não houve commit, push, publicação na Vercel ou deploy.

## Estrutura

```text
src/
├── components/     # Navegação e elementos reutilizáveis
├── data/           # Conteúdo tipado do portfólio
├── sections/       # Secções da página principal
├── styles/         # Tokens e estilos globais
├── test/           # Preparação dos testes
├── types/          # Tipos do conteúdo
├── App.tsx
└── main.tsx
public/              # Favicon
docs/                # Especificação e planeamento
```

## Executar localmente

Requisitos: Node.js `>=22.12.0`.

```bash
npm install
npm run dev
```

## Verificações

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

## Conteúdo

Os dados do portfólio estão centralizados em [`src/data/portfolio.ts`](src/data/portfolio.ts). As atribuições a projectos devem ser sustentadas por fontes públicas e confirmadas por Victor Pedro antes de serem ampliadas.

## Deploy

O build de produção do Vite é gerado em `dist/` e pode ser ligado à Vercel depois de revisão e autorização. Não há domínio ou variáveis de ambiente configurados.

## Documentação

A documentação das Fases 01 a 04 está em [`docs/`](docs/):

1. [`Visão geral`](docs/01-visao-geral.md)
2. [`Requisitos funcionais`](docs/02-requisitos-funcionais.md)
3. [`Requisitos não funcionais`](docs/03-requisitos-nao-funcionais.md)
4. [`Stack tecnológica`](docs/04-stack-tecnologica.md)
5. [`Arquitectura`](docs/05-arquitectura.md)
6. [`Identidade visual e UI/UX`](docs/06-identidade-visual-ui-ux.md)
7. [`Conteúdo do portfólio`](docs/07-conteudo-do-portfolio.md)
8. [`GitHub e Vercel`](docs/08-github-e-vercel.md)
9. [`Roadmap`](docs/09-roadmap.md)
10. [`Pendências e decisões`](docs/10-pendencias-e-decisoes.md)

### Fase 02 — Conceção visual

11. [`Referências visuais`](docs/11-referencias-visuais.md)
12. [`Conceitos visuais`](docs/12-conceitos-visuais.md)
13. [`Sistema de Design`](docs/13-sistema-de-design.md)
14. [`Wireframes`](docs/14-wireframes.md)
15. [`Arquitectura de conteúdo`](docs/15-arquitectura-de-conteudo.md)
16. [`Interacções e animações`](docs/16-interaccoes-e-animacoes.md)
17. [`Responsividade e acessibilidade`](docs/17-responsividade-e-acessibilidade.md)
18. [`Especificação visual final`](docs/18-especificacao-visual-final.md)

### Fase 04 — Conteúdo e evidência

19. [`Inventário de projectos`](docs/19-inventario-de-projectos.md)
20. [`Aurio Burger`](docs/20-projecto-aurio-burger.md)
21. [`Oficina Tecnoluxe`](docs/21-projecto-oficina-tecnoluxe.md)
22. [`Txully Creme`](docs/22-projecto-txully-creme.md)
23. [`Qualidade do Código`](docs/23-projecto-qualidade-do-codigo.md)
24. [`Contactos e informações pendentes`](docs/24-contactos-e-informacoes-pendentes.md)

A direcção visual está registada em [`DESIGN.md`](DESIGN.md) e o contexto do produto em [`PRODUCT.md`](PRODUCT.md).
