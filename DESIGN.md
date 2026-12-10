<!-- MIT licensed. Original design guide: cloudflare.com, via https://opendesignmd.com. License: https://opendesignmd.com/licenses/ . Adapted for iotation. -->

# How iotation.in should be designed

## Overview

iotation is an IoT and industrial automation company, and the site should present it as a confident, engineering-led partner for pharmaceutical, food, beverage, and process industries. The design keeps the clarity and restraint of a modern enterprise system, but uses the client's deep purple as the primary brand color, with orange reserved for calls-to-action and highlights. The purple carries identity and trust. The orange carries action.

The visual system is built on a white canvas with near-black ink. Purple appears in headlines, section emphasis, the navigation active state, and the footer. Orange appears only where the visitor is asked to do something, such as Contact or Request a Quote, and as the short rule under section headings, which echoes the star marks used in the current brand. A soft lavender panel carries the partner and technology sections, which gives the page depth without adding new accent colors.

The Domain Expertise page is the centerpiece of the site. Its honeycomb of hexagons, each tied to an industry, is the strongest visual asset the client has, so it is treated as a signature component rather than a decorative graphic. Everywhere else the layout stays calm and structured, so the hexagons remain the most memorable element.

## Colors

The palette is a purple-led brand system with a white canvas and a single warm action color. Domain colors are used only inside the hexagon component on the Domain Expertise page.

| token         | value   | use                                                                       |
| ------------- | ------- | ------------------------------------------------------------------------- |
| canvas        | #FFFFFF | Primary page background, card surfaces                                    |
| ink           | #1D1D1D | Body text, supporting copy                                                |
| heading-ink   | #3E2A6E | Page and section headings (brand purple)                                  |
| brand-primary | #3E2A6E | Primary brand color: headings, navigation active state, footer background |
| brand-hover   | #2E1F55 | Hover and pressed state for purple elements                               |
| brand-tint    | #E6E4EF | Panel backgrounds for partner, experience, and technology sections        |
| action        | #E8832A | CTA buttons, section rule accents, icon highlights                        |
| action-hover  | #C96B1E | Hover state for orange buttons and links                                  |
| muted-ink     | #4A4A4A | Secondary descriptions, metadata, captions                                |
| border-light  | #E5E5E5 | Dividers, card outlines, table rules                                      |
| border-medium | #CFCBDD | Secondary button borders, input borders (purple-tinted neutral)           |

Orange (#E8832A) is a warm accent, so it does not meet the contrast ratio for text on white. It should never carry small text on white. CTA buttons use ink text (#1D1D1D) on the orange fill, which gives strong contrast. Orange links should be underlined and paired with the darker hover color.

Purple is the primary brand color and carries the most visual weight. Use it for headings and navigation, and for the footer background with white text. Do not use purple for CTA buttons, so the orange action signal stays unique.

### Domain colors (hexagon component only)

These colors outline the industry hexagons on the Domain Expertise page. They must not be used anywhere else on the site.

| domain                                        | value   |
| --------------------------------------------- | ------- |
| pharmaceutical                                | #1F3FD1 |
| bio-technology                                | #1E8A2E |
| brewery                                       | #E8C300 |
| distillery                                    | #E0109B |
| dairy                                         | #39C94A |
| beverages                                     | #F0A000 |
| vegetable-oil                                 | #E0242E |
| automotive                                    | #1E9BE0 |
| core (industrial automation and industry 4.0) | #3E2A6E |

## Typography

Inter is the single typeface. Headlines use Inter at heavier weights to match the bold, poster-like hierarchy of the current site. Body text stays regular and comfortable for technical reading. Open-source alternatives are acceptable if the client prefers a different family, but keep one family across the site.

| token           | family |      size | weight | leading | tracking | use                                                    |
| --------------- | ------ | --------: | -----: | ------: | -------: | ------------------------------------------------------ |
| hero-display    | Inter  |    3.5rem |    800 |    1.05 |  -0.02em | Home hero headline, Domain Expertise title             |
| section-display | Inter  |    2.5rem |    700 |    1.15 |  -0.01em | Section headings such as "What we do" and "Who we are" |
| card-title      | Inter  |   1.25rem |    700 |     1.3 |        0 | Service card titles, sub-section headings              |
| body-large      | Inter  |  1.125rem |    400 |     1.6 |        0 | Hero descriptions, introductory paragraphs             |
| body            | Inter  |      1rem |    400 |     1.6 |        0 | Service descriptions, general copy                     |
| body-small      | Inter  |  0.875rem |    400 |     1.5 |        0 | Service detail lines, captions, partner text           |
| label           | Inter  |   0.75rem |    600 |     1.4 |   0.05em | Small eyebrow labels, hexagon captions                 |
| navigation      | Inter  | 0.9375rem |    500 |     1.4 |        0 | Top navigation items                                   |

Display headings use tight tracking to feel compact and confident. Body copy keeps generous leading, because the audience reads long technical descriptions and compliance documentation.

## Layout

The layout uses a centered container with a maximum width of about 1200px, with section padding of 5rem or more. Content stays inside the container, which keeps the page calm even when it describes many services.

The home hero places the headline and description on the left, with a technology illustration or photograph on the right. The "Who we are" section uses a three-column grid for its three core statements, each marked with an orange star icon. The "What we do" section uses a three-by-three service grid, which matches the current site and reads quickly on desktop.

Section headings are followed by a short orange rule, centered under the heading. This is the main recurring brand detail. Use it consistently for all section headings.

The partner and experience section sits on the lavender brand-tint panel. Vendor logos and product photography appear in a row or grid, arranged in a clear hierarchy: partner names first, then product lists.

The navigation bar spans the full width. The logo sits left, navigation items center-right, and the Contact button sits at the far right. The active page item uses the purple brand color with a short underline.

The footer uses the purple brand background, with white text and orange used only for the contact button in the footer.

## Visual language

Iconography is line-based and technical, drawn in dark purple outlines on white. Icons represent industrial concepts such as control panels, factory buildings, cloud data, dashboards, and monitoring devices. Use the same stroke weight across all icons.

Photography shows real industrial equipment, PLCs, control panels, and factory settings. Keep images unfiltered and high in clarity, because the client's credibility rests on showing actual hardware. Vendor logos appear in their original colors on white or the lavender panel.

Illustration is limited. Where it is used, it is a simple flat style in purple and white, with orange used sparingly for highlights. Avoid decorative gradients or 3D effects, which would compete with the honeycomb.

The Domain Expertise hexagon is the only place where bright, saturated colors appear. Each hexagon has a glowing outline in its domain color. The center hexagon, Industrial Automation and Industry 4.0, is filled with brand purple and carries white text.

## Components

### Primary Button (Call to Action)

- **Anatomy**: Text label centered in a filled rectangle
- **Surface**: Orange fill (#E8832A) with ink text (#1D1D1D)
- **Typography**: body token, weight 600
- **Shape**: 0.5rem border radius, no border
- **Spacing**: 0.875rem vertical padding, 1.5rem horizontal padding
- **States**: Hover shifts to action-hover (#C96B1E) with ink text. Focus shows a 2px purple outline with 2px offset.
- **Variants**: "Contact Us", "Request a Quote", and "Enquire Now" share identical styling

### Secondary Button

- **Anatomy**: Text label in an outlined rectangle
- **Surface**: White background with border-medium (#CFCBDD) border, purple text
- **Typography**: body token, weight 500
- **Shape**: 0.5rem border radius, 1px border
- **States**: Hover fills with brand-tint (#E6E4EF). Focus follows the primary button outline.
- **Use**: Secondary actions such as "View Services" or "Download Brochure"

### Service Card

- **Anatomy**: Icon at top, card title, short rule, description text
- **Surface**: White background, no shadow, light divider on the outer edge
- **Typography**: card-title for the heading, body-small for the description
- **Shape**: No border radius on cards, to match the square structure of the grid
- **Spacing**: 1.5rem internal padding, 2.5rem between rows
- **Composition**: Three columns on desktop, one column on mobile
- **Variants**: Automation Solutions, Control Panels, Software Development, Smart Factory Solutions, Legacy Control Systems, Data Solutions, Business Improvement, Virtualization, Support and AMC

### Hexagon Domain Tile

- **Anatomy**: Regular hexagon outline with a label centered inside it
- **Surface**: White fill, with a glowing outline in the domain color from the domain colors table
- **Typography**: body-small, weight 600, ink color, centered
- **Shape**: Regular hexagon, pointed top, sized so that eight outer tiles surround one center tile in a honeycomb arrangement
- **States**: On hover, the outline glow intensifies and the tile lifts slightly. Keyboard focus shows a purple outline.
- **Composition**: A cluster of one center tile (core) and eight outer tiles (Pharmaceutical, Bio-Technology, Brewery, Distillery, Dairy, Beverages, Vegetable Oil, Automotive). The cluster sits on the left side of the Domain Expertise page.
- **Mobile**: The honeycomb becomes a two-column grid of hexagon tiles, with the center tile at the top

### Domain Expertise Panel

- **Anatomy**: Hexagon honeycomb on the left, heading and description on the right
- **Heading**: "Experts in multiple lines of business," using section-display in brand purple
- **Description**: Short paragraph naming the industries served, using body-large
- **Spacing**: The honeycomb and text are vertically centered, with 4rem between them on desktop
- **Composition**: Two columns on desktop, stacked on mobile with the honeycomb first

### Accordion

- **Anatomy**: Question text left, toggle icon right, expandable answer below
- **Surface**: White background, separated by light horizontal rules (#E5E5E5)
- **Typography**: Question uses body at weight 600 in ink color; answer uses body at weight 400
- **Toggle**: Plus and minus marks in purple (#3E2A6E), with no container
- **States**: Collapsed shows plus, expanded shows minus. Keyboard-activatable with aria-expanded.

### Navigation Bar

- **Anatomy**: Logo left, navigation links center-right, Contact button far right
- **Links**: Home, About, Services, Domain Expertise, Contact
- **Surface**: White background with a thin border-light bottom rule
- **Typography**: navigation token for links
- **Active state**: Purple text with a 2px purple underline below the active item
- **Mobile**: Collapses to a menu button with the same items stacked vertically

### Section Label

- **Anatomy**: Small uppercase eyebrow text above a major heading
- **Typography**: label token, brand-primary color
- **Spacing**: Tight margin below, larger gap above

### Section Rule

- **Anatomy**: A short horizontal line centered under a section heading
- **Surface**: Action orange (#E8832A)
- **Dimensions**: About 80px wide, 3px tall
- **Use**: Under every major section heading on the site

## Domain Expertise page

This page is the signature page of the site. It presents the company's experience across industries, and the hexagon honeycomb is its main visual.

The structure is: hero heading "Domain Expertise" in hero-display brand purple, followed by the honeycomb and descriptive panel. Below that, a short line introduces the industries, and a closing call-to-action links to the Contact page.

The honeycomb should be built as real, accessible content, not only as an image. Each hexagon is a link or labeled element, so screen readers announce each industry name. The hexagon cluster should also include a text list of the same industries for accessibility and search indexing.

Hover and focus states should reveal a short line of detail, such as the services delivered for that industry, without moving the layout. Keep this detail optional so the page still works without interaction.

## Responsive behavior

The desktop layout places the hexagon honeycomb and text side by side. On tablets and phones, the text stacks below the honeycomb, and the honeycomb scales down while keeping its structure.

On narrow screens, the honeycomb converts to a two-column grid of hexagon tiles so the labels stay readable. The center core tile stays at the top and full width.

Service cards move from three columns to two on tablets and one column on phones. Section headings scale down to about 2rem on phones, with the orange section rule kept at the same width.

Navigation collapses to a menu button on screens narrower than the navigation width. The Contact button remains visible in the menu header, so the main action is never hidden.

Vendor logos reflow into a grid of two or three per row. Keep logos at a consistent height so the row feels even.

## Practical implementation guidance

### Preserve

- Purple as the primary brand color for headings, navigation, and the footer
- Orange used only for CTA buttons, section rules, and highlight icons
- The honeycomb as the signature visual on the Domain Expertise page
- The three-column "Who we are" statements with orange star icons
- The three-by-three service grid in "What we do"
- The lavender brand-tint panel for partner and experience sections
- Real photography of industrial equipment

### Avoid

- Using purple for CTA buttons, which would weaken the orange action signal
- Using orange text on white for small body copy
- Adding domain colors anywhere outside the hexagon component
- Heavy shadows, gradients, or 3D effects on cards and buttons
- Cramped body copy, which would hurt readability of technical content
- Stock imagery that does not show the client's actual equipment

### Recommended Build Order

1. Establish color tokens and apply canvas, ink, and brand-primary as base styles
2. Set up Inter with the full type scale, including heavy display weights
3. Build the navigation bar with logo, links, and the Contact button, then the purple footer
4. Build the home hero, the "Who we are" statements, and the section rule component
5. Create the three-by-three service grid with service cards
6. Build the hexagon honeycomb and the Domain Expertise page
7. Add the partner and experience panel, the accordion, and the contact section
8. Polish spacing, focus states, and responsive breakpoints

### Accessibility

- Orange (#E8832A) on white fails contrast for small text, so use it only for buttons with ink text, decorative rules, and icons. Do not place orange body text on white.
- Purple headings (#3E2A6E) on white meet contrast requirements comfortably.
- Every hexagon must have a readable text label and an accessible name, and must not depend on color alone to convey the industry.
- Domain colors are decorative outlines. Each domain name is also written as text, so color is never the only identifier.
- Keyboard users must be able to tab through the honeycomb tiles, with a visible purple focus outline.
- Accordion toggles should be keyboard-activatable and expose aria-expanded.
- Logo images in the partner section need alt text naming each partner.
- Consider reducing hexagon hover animations for users who prefer reduced motion.

## Scope note

This guide adapts the Cloudflare marketing design guide to iotation's brand. It covers the home page, the "Who we are" and "What we do" sections, the partner and experience panel, the Domain Expertise page with its hexagon component, the contact section, and the navigation and footer. Product detail pages, the case-study and blog system, and admin interfaces are not covered. Measurements are practical targets based on the client's current desktop pages and should be confirmed with the client's brand guidelines before production.
