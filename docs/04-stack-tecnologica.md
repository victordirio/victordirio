# 04. Stack tecnológica

## Stack recomendada e aprovada para a Fase 03

A stack foi confirmada no pedido de implementação da Fase 03. A recomendação foi mantida sem adicionar dependências opcionais sem necessidade.

Para o início, recomenda-se:

| Tecnologia | Decisão | Justificação |
|---|---|---|
| React.js | Recomendada | Permite organizar conteúdo em componentes reutilizáveis e tem um ecossistema adequado ao projecto. |
| TypeScript | Recomendada | Melhora a segurança dos dados de projectos, competências e outros conteúdos. |
| Vite | Recomendada | Configuração simples e rápido ciclo de desenvolvimento. |
| CSS moderno | Recomendada inicialmente | Mantém a base simples e facilita o domínio da linguagem antes de adicionar abstrações. |
| Lucide Icons | Opcional | Fornece ícones consistentes sem depender de imagens. |
| React Router | Não recomendado nesta fase | Uma página principal com secções não exige rotas; pode ser introduzido apenas se surgir uma necessidade real. |
| Tailwind CSS | Aprovação pendente | Pode acelerar o desenvolvimento, mas exige configuração e aprendizagem adicional. |
| Framer Motion | Aprovação pendente | Não deve ser usado antes de existirem animações específicas e medidas de acessibilidade. |
| Git e GitHub | Obrigatórios | Versionamento e publicação do código. |
| Vercel | Recomendada | Adequada ao deploy de uma aplicação estática ou React construída com Vite. |

## Tecnologias a validar

HTML5, CSS3, JavaScript, TypeScript, React.js, Vite, Tailwind CSS, Python, FastAPI, PostgreSQL, SQL, Git, GitHub, Docker e Netlify aparecem como possíveis tecnologias de estudo ou experiência.

Nenhuma delas deve ser apresentada como competência dominada sem confirmação do proprietário.

## Decisões de implementação

- React, TypeScript Strict e Vite foram inicializados.
- CSS Modules e tokens CSS foram adoptados.
- Lucide React é usado para ícones pontuais.
- Vitest e React Testing Library cobrem os comportamentos principais.
- ESLint e Prettier foram configurados.
- Tailwind, Framer Motion e React Router não foram adicionados por não serem necessários à página actual.
