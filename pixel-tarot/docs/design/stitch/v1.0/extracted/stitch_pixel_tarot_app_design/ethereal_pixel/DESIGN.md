---
name: Ethereal Pixel
colors:
  surface: '#fbf9f5'
  surface-dim: '#dbdad6'
  surface-bright: '#fbf9f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ef'
  surface-container: '#efeeea'
  surface-container-high: '#eae8e4'
  surface-container-highest: '#e4e2de'
  on-surface: '#1b1c1a'
  on-surface-variant: '#47464d'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f0ed'
  outline: '#78767e'
  outline-variant: '#c9c5ce'
  surface-tint: '#5e5a7d'
  primary: '#181534'
  on-primary: '#ffffff'
  primary-container: '#2d2a4a'
  on-primary-container: '#9691b7'
  inverse-primary: '#c7c2ea'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fed488'
  on-secondary-container: '#785a1a'
  tertiary: '#1d1337'
  on-tertiary: '#ffffff'
  tertiary-container: '#32284d'
  on-tertiary-container: '#9b8fbb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e4dfff'
  primary-fixed-dim: '#c7c2ea'
  on-primary-fixed: '#1a1736'
  on-primary-fixed-variant: '#464364'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#cdc0ee'
  on-tertiary-fixed: '#1f1539'
  on-tertiary-fixed-variant: '#4b4167'
  background: '#fbf9f5'
  on-background: '#1b1c1a'
  surface-variant: '#e4e2de'
typography:
  display-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Be Vietnam Pro
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  display-lg-mobile:
    fontFamily: Be Vietnam Pro
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  container-padding: 20px
  gutter: 12px
---

## Brand & Style

The design system is centered on a "Mystic Minimalist" aesthetic. It balances the digital precision of pixel art with the warmth of traditional divination. The target audience seeks daily guidance and emotional reflection, requiring a UI that feels like a calm, sacred space rather than a chaotic game.

The style combines high-end editorial Minimalism with subtle "Retro-Digital" accents. This is achieved through generous whitespace (negative space), a sophisticated warm palette, and restrained "pixel-frame" borders that act as delicate containers for content. The emotional response should be one of curiosity, serenity, and professional reliability.

## Colors

The palette is anchored by a warm ivory background to prevent the "cold" feeling of pure white, evoking the texture of aged parchment or high-quality paper. 

- **Primary (Deep Navy-Purple):** Used for primary actions, headers, and core brand moments. It represents the mystery of the night sky.
- **Secondary (Muted Gold):** Reserved for highlights, special card edges, and significant insights. It adds a premium, "illuminated manuscript" feel.
- **Tertiary (Lavender):** Used for subtle accents, inactive states, or soft categorizations to maintain a gentle atmosphere.
- **Neutral/Base:** The ivory base creates a low-strain reading environment. Text is rendered in charcoal rather than pure black to soften the contrast and maintain elegance.

## Typography

This design system utilizes **Be Vietnam Pro** (as a proxy for high-quality Korean sans-serifs like Pretendard) to ensure maximum readability and a contemporary feel. 

Typography is used to create a clear hierarchy:
- **Headlines:** Use tighter letter spacing and heavier weights to feel grounded and authoritative.
- **Body Text:** Uses a generous line height (1.6) to ensure the contemplative content is easy to digest.
- **Labels:** Small caps or increased letter spacing are used for metadata to provide an editorial, organized look.

## Layout & Spacing

The layout follows a **Fluid Grid** model optimized for mobile-first interaction. 

- **Margins:** A standard 20px horizontal margin ensures content doesn't feel cramped against the device edges.
- **Vertical Rhythm:** Spacing follows a 4px baseline, but leans heavily on `lg` (24px) and `xl` (32px) increments to maintain the "generous whitespace" brand pillar.
- **Touch Targets:** All interactive elements maintain a minimum height of 44px to ensure accessibility and ease of use during "today's three cards" selection.
- **Stacking:** Content cards are stacked vertically with 16px gutters, allowing the ivory background to breathe between elements.

## Elevation & Depth

Elevation is achieved through a combination of **Tonal Layering** and **Subtle Shadows**. 

1.  **Base Layer:** The Ivory (#FDFBF7) background.
2.  **Surface Layer:** Content cards and containers use the same Ivory but are defined by a 1px "pixelated" border (using a stepped stroke or thin charcoal line) and a very soft, diffused shadow (Blur: 12px, Opacity: 5%, Color: Primary).
3.  **Active Layer:** Elements currently being interacted with (like a flipped card) use a Secondary (Gold) glow effect instead of a traditional shadow to signify "spiritual energy" or importance.

Avoid heavy blurs or deep black shadows; the goal is a "floating paper" effect.

## Shapes

The shape language is **Soft (0.25rem)**. While the "Pixel" theme implies sharp edges, this design system uses "Soft" roundedness for containers to maintain the "Warm and Inviting" brand promise. 

The "Pixel" aspect is interpreted through:
- **Pixel-Frame Borders:** 1pt borders that may have notched corners or a slight "stepped" aesthetic on the corners only, while the main body remains softly rounded.
- **Internal Dividers:** Thin, 1px horizontal lines in Lavender to separate content sections within a card.

## Components

- **Buttons:** Primary buttons are Solid Navy-Purple with Ivory text. They feature a 4px (Soft) corner radius. Secondary buttons use a Gold border with Gold text.
- **Tarot Cards:** The centerpiece component. On mobile, cards should be 1px bordered with a "Pixel-frame" motif. The card back uses a Lavender/Navy geometric pattern.
- **Category Chips:** Used for filtering "Love," "Work," or "Spirit" readings. These are pill-shaped with a Lavender tint and Charcoal text, transitioning to Navy-Purple when selected.
- **Input Fields:** Minimalist design with only a bottom border in Lavender. When focused, the border turns Gold.
- **Selection Trays:** The "Three Cards" selection area uses a subtle recessed Tonal Layer (slightly darker ivory) to indicate a drop zone.
- **Instructional Banners:** Small, centered text blocks with Lavender accents to guide the user through the shuffle and selection process.