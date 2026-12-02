# 07. Conteúdo do portfólio

## Conteúdo confirmado

O briefing identifica Víctor Dirio como **Programador Júnior**. O repositório público `victordirio/Qualidade_De_Codigo` e o respectivo histórico permitem descrever, com atribuição limitada, um projecto académico em Python e FastHTML.

O projecto está integrado em [`src/data/portfolio.ts`](../src/data/portfolio.ts). O estado, a composição do grupo e a divisão completa do trabalho académico continuam por confirmar; o texto do portfólio limita-se à evidência pública do repositório.

## Informações pendentes

As seguintes informações devem ser fornecidas ou validadas por Víctor Dirio:

- Biografia e áreas de interesse profissional.
- Nome completo e fotografia profissional.
- Percurso académico.
- Cursos e certificações.
- Estado actual do projecto Qualidade do Código e contexto do grupo.
- Contributo individual exacto no projecto Qualidade do Código.
- Autoria, contributo, estado e tecnologias dos projectos Aurio Burger e Oficina Tecnoluxe.
- URL correcto, autoria, contributo, estado e tecnologias do projecto Txully Creme.
- Tecnologias com experiência prática.
- Tecnologias em aprendizagem.
- Tecnologias apenas familiares.
- Links directos e actuais para os sites e demonstrações dos projectos.
- Imagens ou capturas de ecrã.
- Email profissional.
- LinkedIn e GitHub.
- Currículo em PDF.
- Idiomas.
- Localização e disponibilidade profissional.

## Modelo recomendado para projectos

```ts
interface Project {
  name: string
  summary: string
  problem: string
  features: string[]
  technologies: string[]
  contribution: string
  status: 'concluido' | 'em-desenvolvimento' | 'prototipo' | 'por-confirmar'
  demoUrl?: string
  repositoryUrl?: string
  image?: {
    src: string
    alt: string
  }
}
```

O modelo permanece separado dos componentes visuais. Só se publica um link de demonstração quando o endereço e o funcionamento forem verificados.
