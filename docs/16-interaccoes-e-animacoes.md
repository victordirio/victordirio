# 16. Interacções e animações

## Navegação

- A navegação deve funcionar por ancoras.
- O cabeçalho pode continuar visível ou tornar-se compacto ao percorrer a página.
- Em desktop, indicar apenas a secção ativa.
- Em mobile, usar menu por painel ou dropdown simples.

## Hover

- Links: mudança de cor e sublinhado em `150 ms`.
- Botões: mudança de fundo em `150 ms` e deslocamento máximo de `2 px`.
- Projectos: mudança mínima na borda e no título.
- Imagens: zoom máximo de `1.02`; desativado em dispositivos touch.

## Foco

- Outline azul de `3 px`.
- Offset de `3 px`.
- Foco visível em teclado e não apenas em `:hover`.

## Projectos

- O link da imagem e o link do título devem apontar para o mesmo destino.
- No mínimo, manter o nome do projecto, descrição e tecnologias sempre legíveis.
- Evitar overlays que escondam texto.

## Entrada

Animações de entrada são opcionais e devem ser utilizadas apenas no hero e quando não interferirem com a renderização:

- Opacidade de `0` para `1`.
- Deslocamento vertical máximo de `12 px`.
- Duração entre `250 ms` e `450 ms`.
- Apenas elementos cuja entrada seja perceptível.

Não usar animações sequenciais em lista completa de projectos ou competências.

## Tema

Se aprovado:

- Guardar preferência no dispositivo.
- Respeitar a preferência do sistema inicialmente.
- Usar botão com nome acessível.
- Evitar alteração repentina de tema.

## Movimento reduzido

Todos os movimentos e animações devem obedecer a:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Scroll

O `scroll-behavior: smooth` será aplicado apenas a navegação por ancoras e não será usado como efeito decorativo.
