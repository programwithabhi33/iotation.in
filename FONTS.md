# iotation Typography

## Font pairing

| role | family | why |
|---|---|---|
| Headings | Barlow | Engineering-inspired, DIN-style lettering that signals industrial credibility |
| Body and UI | Inter | Clean, highly readable at small sizes for technical copy and forms |

Both fonts are free under the SIL Open Font License and available on Google Fonts.

## Font loading

Load only the weights you use, to keep the page fast.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

```css
:root {
  --font-heading: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  --font-body: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
}
```

## Type scale

| token | family | size | weight | line height | letter spacing | use |
|---|---|---:|---:|---:|---:|---|
| display | Barlow | 3.5rem | 800 | 1.05 | -0.01em | Home hero headline, "Domain Expertise" title |
| h1 | Barlow | 2.75rem | 700 | 1.1 | 0 | Page titles |
| h2 | Barlow | 2.25rem | 700 | 1.15 | 0 | Section headings such as "Who we are" and "What we do" |
| h3 | Barlow | 1.5rem | 600 | 1.25 | 0 | Service card titles, sub-section headings |
| body-large | Inter | 1.125rem | 400 | 1.6 | 0 | Hero descriptions, introductions |
| body | Inter | 1rem | 400 | 1.6 | 0 | General copy, service descriptions |
| body-small | Inter | 0.875rem | 400 | 1.5 | 0 | Captions, partner text, metadata |
| label | Inter | 0.75rem | 600 | 1.4 | 0.05em | Eyebrow labels, uppercase tags |
| nav | Inter | 0.9375rem | 500 | 1.4 | 0 | Navigation links |
| button | Inter | 1rem | 600 | 1.2 | 0 | Buttons and CTAs |

## Usage rules

- Use Barlow only for headings, section titles, and short display text. Do not use it for paragraphs.
- Use Inter for everything else, including navigation, buttons, forms, and body copy.
- Keep Barlow headings in sentence case or title case. Avoid all caps for long headings, because condensed letters become harder to read in capitals. Use all caps only for short labels with the label token.
- Set body text in dark ink (#1D1D1D) on white, and headings in brand purple (#3E2A6E).
- Keep line length between 60 and 80 characters for body text.

## Responsive sizing

On screens narrower than 768px, scale headings down with `clamp()` so they stay proportional:

```css
h1.display { font-size: clamp(2.25rem, 5vw, 3.5rem); }
h2          { font-size: clamp(1.75rem, 3.5vw, 2.25rem); }
body        { font-size: 1rem; }
```

## Accessibility

- Maintain a minimum body size of 16px (1rem), and use relative units so users can scale text.
- Keep contrast at 4.5:1 or higher for body text. Purple headings and dark ink on white meet this.
- Avoid placing Barlow ExtraBold at small sizes, where its tight counters can reduce legibility.
