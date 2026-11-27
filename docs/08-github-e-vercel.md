# 08. GitHub e Vercel

## Estado inicial

A pasta actualmente não contém ficheiros nem repositório Git. Não existe configuração existente de GitHub ou Vercel para preservar.

Não foi criado ou publicado nenhum repositório remoto nesta fase.

## Convenções propostas

- `main`: versão estável.
- `develop`: integração de trabalho, caso o fluxo passe a exigir.
- `feature/nome-da-funcionalidade`: funcionalidades novas.
- `docs/nome-da-documentacao`: alterações documentais.
- Commits em português, no imperativo e com assunto curto.

## Estrutura de versionamento

Não versionar:

- Dependências.
- Builds.
- Ficheiros de ambiente.
- Credenciais.
- Sistemas e caches locais.
- Ficheiros temporários.

O `.gitignore` desta fase foi preparado para futuros projectos Node/Vite, sem instalar dependências.

## Deploy na Vercel

Depois da implementação e com aprovação:

1. Criar ou utilizar o repositório GitHub de Víctor Dirio.
2. Confirmar o comando de build da stack escolhida.
3. Associar o repositório à Vercel.
4. Configurar o diretório de output adequado.
5. Definir variáveis de ambiente, apenas se forem necessárias.
6. Validar o preview de cada alteração.
7. Promover manualmente a versão principal para produção.

Para Vite, o build típico é definido pela aplicação futura e não deve ser assumido antes da inicialização do projecto.
