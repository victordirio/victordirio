# 05. Arquitectura proposta

## Princípios

- Manter a estrutura simples.
- Separar dados de componentes.
- Preferir secções independentes.
- Evitar abstrações sem uso real.
- Facilitar a substituição de textos e projectos.

## Estrutura futura proposta

```text
src/
├── components/
│   ├── common/
│   ├── navigation/
│   └── ui/
├── sections/
├── layouts/
├── data/
├── assets/
│   ├── images/
│   └── files/
├── hooks/
├── utils/
├── styles/
└── types/
```

## Responsabilidade dos directórios

- `components/`: elementos reutilizáveis e pequenos.
- `sections/`: blocos da página, como apresentação, projectos e contactos.
- `layouts/`: estrutura partilhada da página.
- `data/`: dados de projectos, competências, formação e contactos.
- `assets/`: imagens, documentação descarregável e outros recursos.
- `hooks/`: lógica React reutilizável.
- `utils/`: funções auxiliares puras.
- `styles/`: estilos globais e tokens visuais.
- `types/`: tipos TypeScript partilhados.

Uma pasta `pages/` só será necessária se o site passar a ter múltiplas rotas. O conteúdo inicial pode ser entregue como uma página com navegação por secções.
