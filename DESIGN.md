---
name: D de Doce
description: A vibrant, playful landing page for a candy store.
colors:
  primary: "#FF007F"
  secondary: "#00F0FF"
  tertiary: "#FFE600"
  accent: "#B200FF"
  neutral-light: "#F9F9FF"
  neutral-dark: "#1A1A24"
typography:
  h1:
    fontFamily: Fredoka, sans-serif
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.1
  h2:
    fontFamily: Fredoka, sans-serif
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.2
  h3:
    fontFamily: Fredoka, sans-serif
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.3
  body-lg:
    fontFamily: Fredoka, sans-serif
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.5
  body-md:
    fontFamily: Fredoka, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 8px
  md: 16px
  lg: 24px
  full: 9999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 80px
---

# D de Doce (Paraíso Divertido)

## Overview
Uma landing page colorida, vibrante e lúdica para uma loja de doces. A estética é focada em energia e diversão, utilizando cores fortes e contrastantes (magenta, ciano, amarelo neon) sobre um fundo claro, evocando a alegria de uma loja cheia de balas, pirulitos e guloseimas.

## Colors
- **Primary (Magenta #FF007F):** Usado para chamadas principais, botões e destaques de marca. Traz muita energia.
- **Secondary (Cyan #00F0FF):** Cor de apoio, excelente para contrastar com o magenta e criar um visual vibrante.
- **Tertiary (Neon Yellow #FFE600):** Usado para pequenos detalhes, ícones ou badges de desconto/novidade.
- **Accent (Purple #B200FF):** Para profundidade em ilustrações ou gradientes.
- **Neutral Light (#F9F9FF):** Fundo principal, um off-white quase azulado para deixar as outras cores brilharem.
- **Neutral Dark (#1A1A24):** Para textos principais, garantindo legibilidade sem ser um preto absoluto.

## Typography
A família tipográfica **Fredoka** foi escolhida por suas bordas arredondadas e aspecto amigável e "fofinho", que combina perfeitamente com doces e produtos infantis. 

## Layout
O layout utiliza larguras contidas (max-width de 1200px) e espaços generosos entre as seções (espaçamento `xl` de 80px) para permitir que as animações e imagens dos doces "respirem".

## Elevation & Depth
Não dependemos de sombras pesadas e realistas, mas sim de sombras coloridas ou deslocadas (hard shadows) para um visual mais pop/cartoon. Quando usarmos sombras sutis, elas devem ser amplas e com um leve tom da cor do elemento.

## Shapes
Formas **altamente arredondadas**. Botões são formato pílula (`rounded.full`), cards têm bordas bem curvas (`rounded.lg`).

## Do's and Don'ts
- **Do:** Use as cores primárias e secundárias com abundância.
- **Do:** Aplique bordas arredondadas e formas amigáveis a todos os componentes interativos.
- **Don't:** Não utilize cantos pontiagudos de 90 graus em botões ou cards.
- **Don't:** Não deixe o texto ilegível colocando cores claras sobre fundos brancos (mantenha o contraste alto para o texto principal).
