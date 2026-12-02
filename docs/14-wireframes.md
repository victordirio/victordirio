# 14. Wireframes

Os wireframes abaixo são esquemas estruturais de baixa fidelidade. Não representam componentes implementados.

## Desktop

```text
+--------------------------------------------------------------------+
| [VD]       Sobre    Competências    Projectos    Percurso    Contacto |
+--------------------------------------------------------------------+
|                                                                    |
|  01 / APRESENTAÇÃO                                                 |
|                                                                    |
|  VÍCTOR DIRIO                                                      |
|  Programador Júnior                                                |
|                                                                    |
|  Texto breve baseado em experiência real.                          |
|                                                                    |
|  [Ver projectos]      [Entrar em contacto]                         |
|                                                                    |
|  [Áreas de interesse] [Stack confirmada]                           |
+--------------------------------------------------------------------+
|                                                                    |
|  02 / SOBRE                                                        |
|                                                                    |
|  Texto pessoal real             | Percurso resumido                 |
|                                  | Objectivos                       |
+--------------------------------------------------------------------+
|                                                                    |
|  03 / COMPETÊNCIAS                                                 |
|                                                                    |
|  Frontend  Backend  Dados  Ferramentas  Design  Engenharia         |
|                                                                    |
|  cada grupo usa estados: prática / familiaridade / aprendizagem    |
+--------------------------------------------------------------------+
|                                                                    |
|  04 / PROJECTOS EM DESTAQUE                                       |
|                                                                    |
|  [Imagem]  Nome do projecto                                        |
|             Problema · contribuição · tecnologias                  |
|             [Demo] [GitHub]                                        |
|                                                                    |
|  [Imagem]  Nome do projecto                                        |
|             Problema · contribuição · tecnologias                  |
|             [Demo] [GitHub]                                        |
+--------------------------------------------------------------------+
|                                                                    |
|  05 / PERCURSO                                                     |
|                                                                    |
|  Experiência prática | Formação e aprendizagem                     |
+--------------------------------------------------------------------+
|                                                                    |
|  06 / CONTACTO                                                     |
|                                                                    |
|  Texto directo                                                     |
|  Email | GitHub | LinkedIn                                         |
+--------------------------------------------------------------------+
| Footer: nome / navegação curta / ano                               |
+--------------------------------------------------------------------+
```

## Tablet

```text
+------------------------------------------------------+
| [VD]                         Sobre ... [Menu]         |
+------------------------------------------------------+
|                                                      |
|  VÍCTOR DIRIO                                        |
|  Programador Júnior                                  |
|                                                      |
|  Texto breve                                         |
|                                                      |
|  [Ver projectos] [Contacto]                          |
+------------------------------------------------------+
|                                                      |
|  SOBRE                                               |
|  Texto  [Percurso resumido]                          |
+------------------------------------------------------+
|  COMPETÊNCIAS                                        |
|  [Frontend] [Backend]                                |
|  [Dados] [Ferramentas]                               |
+------------------------------------------------------+
|  PROJECTOS                                           |
|  [Imagem 45%] | Nome / contexto / links              |
|  [Imagem 45%] | Nome / contexto / links              |
+------------------------------------------------------+
|  PERCURSO                                            |
|  Experiência         | Formação                      |
+------------------------------------------------------+
|  CONTACTO                                            |
+------------------------------------------------------+
| Footer                                               |
+------------------------------------------------------+
```

## Mobile

```text
+--------------------------------+
| [VD]                         [=]|
+--------------------------------+
|                                |
| VÍCTOR DIRIO                   |
| Programador Júnior             |
|                                |
| Texto breve em 3–4 linhas      |
|                                |
| [Ver projectos]                |
| [Entrar em contacto]           |
+--------------------------------+
| SOBRE                          |
|                                |
| Texto pessoal                  |
|                                |
| Objectivo resumido             |
+--------------------------------+
| COMPETÊNCIAS                   |
|                                |
| [Frontend]                     |
| [Backend]                      |
| [Dados]                        |
| [Ferramentas]                  |
+--------------------------------+
| PROJECTOS                      |
|                                |
| [Imagem]                       |
| Nome                           |
| Problema resumido              |
| Etiquetas técnicas             |
| [Demo] [GitHub]                |
|                                |
| [Imagem]                       |
| Nome                           |
| Problema resumido              |
| Etiquetas técnicas             |
| [Demo] [GitHub]                |
+--------------------------------+
| PERCURSO                       |
|                                |
| Experiência                    |
| Formação                       |
+--------------------------------+
| CONTACTO                       |
|                                |
| Email                          |
| GitHub                         |
| LinkedIn                       |
+--------------------------------+
| Footer                         |
+--------------------------------+
```

## Fluxo do menu mobile

O menu mobile usa estado aberto/fechado, bloqueia o scroll apenas se necessário e fecha após seleccionar uma secção. O botão mantém `aria-expanded` e rótulo acessível.
