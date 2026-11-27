# 07. Conteúdo do portfólio

## Conteúdo confirmado

No briefing disponível, existe uma identificação clara de que o proprietário do projecto é Víctor Dirio e que se posiciona como Programador Júnior.

## Informações pendentes

As seguintes informações devem ser fornecidas ou validadas por Víctor Dirio:

- Apresentação pessoal final.
- Nome completo e fotografia profissional.
- Percurso académico.
- Cursos e certificações.
- Experiência prática formal ou informal.
- Projectos concluídos.
- Projectos em desenvolvimento.
- Tecnologias com experiência prática.
- Tecnologias em aprendizagem.
- Tecnologias apenas familiares.
- Contribuição individual em cada projecto.
- Links para demonstrações e repositórios.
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
  status: 'concluido' | 'em-desenvolvimento' | 'prototipo'
  demoUrl?: string
  repositoryUrl?: string
  image?: string
}
```

O modelo pode ser ajustado antes da implementação, mas deve permanecer separado dos componentes visuais.
