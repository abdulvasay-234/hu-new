# HackUnion v2 Design System

## Homepage-aligned foundation

The shared homepage-aligned shell uses `.hu-page`; page content opts into the
new base components with `.hu-foundation`. About, blogs, projects, Dev Days,
organizers, socials, certificates, brand kit, Code of Conduct, and the 404
page use this foundation. The older specifications below are historical and
do not override the homepage-aligned guidance.

The scoped tokens and components live in `src/styles/pages/_hu-foundation.scss`.
The palette is ink `#0e2028`, ivory `#f2f0e6`, cyan `#83dde0`, orange
`#e77c50`, and mist `#b9c9c7`. Use Manrope and Instrument Serif, square
controls, the shared gutter, and a 65-75 character measure for long reading
text. Run `npm run styles:compile` after SCSS changes.

Blog shell markup is generated from the homepage by `scripts/page-shell.mjs`;
edit blog templates in `scripts/generate-blogs.mjs`, not generated HTML.
OpenBuild Week uses its frozen stylesheet and is excluded from this migration.

## 1. Design Philosophy

### Purpose
The design system defines the visual and interaction language for HackUnion v2. It is the single source of truth for how the product should look, feel, and behave across all pages and components.

### Philosophy
HackUnion should feel premium, modern, builder-first, and timeless. The visual system should communicate momentum, technical credibility, and community energy without relying on trends that will age quickly.

The system is designed around four principles:
- Clarity over decoration
- Confidence over noise
- Warmth over cold institutionalism
- Craft over novelty

### Usage Guidelines
- Use the system consistently across all surfaces and page types.
- Prioritize legibility, hierarchy, and emotional resonance.
- Use restraint in color, motion, and ornamentation.
- Let typography, spacing, and composition carry most of the visual identity.

### Do's
- Do make the interface feel considered and editorial.
- Do use strong hierarchy and spacing to create calmness.
- Do express the brand through precise details, not excessive effects.
- Do keep patterns reusable and scalable.

### Don'ts
- Don't make the system feel academic, corporate, or overly playful.
- Don't use decorative elements without functional meaning.
- Don't let motion or color overwhelm content.
- Don't create one-off visual treatments for common patterns.

### Best Practices
- Default to simple, high-trust compositions.
- Use visual emphasis sparingly and intentionally.
- Treat every component as part of a cohesive product language.
- Ensure the system can scale into new content models without redesign.

## 2. Brand Identity

### Purpose
Brand identity translates HackUnion's builder-first positioning into a visual and interaction system.

### Brand Attributes
- Builder-first
- Modern
- Confident
- Collaborative
- Innovative
- Human
- Premium
- Timeless

### Visual Identity Direction
HackUnion's identity should combine technical precision with community warmth. It should feel like a place where builders belong, but also a place where high standards are visible everywhere.

### Usage Guidelines
- Use sharp hierarchy with soft edges and warm surfaces.
- Balance technical structure with subtle personality.
- Keep the identity adaptable across community, events, projects, and partnerships.

### Do's
- Do create a recognizable visual rhythm through spacing and type.
- Do use colors that feel intentional and modern.
- Do anchor the brand in trust and momentum.

### Don'ts
- Don't borrow too heavily from any one tech company.
- Don't drift into startup cliché or gamer aesthetics.
- Don't over-index on trendy gradients or noisy effects.

### Best Practices
- Build recognition through consistency rather than novelty.
- Let content and structure reinforce the brand message.
- Use premium restraint as the default tone.

## 3. Color System

### Purpose
The color system creates hierarchy, emotional tone, and state communication while supporting accessibility and brand distinction.

### Color Strategy
The palette should feel grounded, technically credible, and warm enough to avoid institutional coldness. Use a balanced system with a deep neutral foundation, a calm primary, an energetic accent, and clearly defined semantic colors.

### Primary Palette
- Primary 50: #EEF4FF
- Primary 100: #D9E6FF
- Primary 200: #B6CCFF
- Primary 300: #89AAFF
- Primary 400: #5E87F7
- Primary 500: #2F63E4
- Primary 600: #244FC0
- Primary 700: #1E409A
- Primary 800: #18316F
- Primary 900: #112346

#### Purpose
Primary color is the core brand anchor. It should express focus, trust, and technical momentum.

#### Usage Guidelines
- Use primary for key actions, important links, and brand emphasis.
- Use stronger values for high-priority affordances.
- Use lighter values for soft surfaces and highlights.

#### Do's
- Do use primary to signal direction and priority.
- Do pair primary with strong neutrals for balance.
- Do keep primary usage consistent across CTAs and key indicators.

#### Don'ts
- Don't overuse primary on every interactive element.
- Don't let primary compete with semantic system colors.
- Don't use primary gradients as a default background.

#### Best Practices
- Reserve the strongest primary for critical actions.
- Use lighter tints for supporting states and subtle UI surfaces.

### Secondary Palette
- Secondary 50: #F2F8F7
- Secondary 100: #DCEDE9
- Secondary 200: #B7DDD3
- Secondary 300: #8CC8BC
- Secondary 400: #5CAB9C
- Secondary 500: #2F8E7F
- Secondary 600: #247266
- Secondary 700: #1D5A51
- Secondary 800: #17443D
- Secondary 900: #0F2E2A

#### Purpose
Secondary color adds warmth and community energy while staying sophisticated.

#### Usage Guidelines
- Use secondary for supportive highlights, community signals, and quiet emphasis.
- It should complement primary rather than compete with it.

#### Do's
- Do use secondary in supporting visual motifs and metadata chips.
- Do use it to soften the technical feel where needed.

#### Don'ts
- Don't replace primary with secondary for critical actions.
- Don't use secondary too broadly.

#### Best Practices
- Use secondary as a tonal counterbalance to primary.
- Keep it subtle and controlled.

### Accent Palette
- Accent 50: #FFF4E6
- Accent 100: #FFE2BC
- Accent 200: #FFC885
- Accent 300: #FFAB4D
- Accent 400: #FF8D1F
- Accent 500: #F56C00
- Accent 600: #C75600
- Accent 700: #9C4300
- Accent 800: #733200
- Accent 900: #4E2200

#### Purpose
Accent creates selective energy for highlights, featured items, and moments of momentum.

#### Usage Guidelines
- Use accent sparingly.
- Use it to draw attention to featured opportunities, badges, or key proof points.

#### Do's
- Do reserve accent for moments that deserve emphasis.
- Do use it to create warmth and a builder energy.

#### Don'ts
- Don't use accent as a standard primary action color.
- Don't overuse bright orange in large blocks.

#### Best Practices
- Use accent as a seasoning, not a foundation.
- Limit accent to a small percentage of the interface.

### Neutral Palette
- Neutral 0: #FFFFFF
- Neutral 50: #F8FAFC
- Neutral 100: #EEF2F7
- Neutral 200: #D6DDE7
- Neutral 300: #B1BCCB
- Neutral 400: #8C99AB
- Neutral 500: #667384
- Neutral 600: #4A5666
- Neutral 700: #313B49
- Neutral 800: #1F2733
- Neutral 900: #11161D
- Neutral 950: #0A0E14

#### Purpose
Neutrals provide the structural base for typography, surfaces, borders, and layout hierarchy.

#### Usage Guidelines
- Use neutrals as the dominant palette.
- Build most of the UI in neutral tones, allowing primary and accent colors to stand out.

#### Do's
- Do use neutral layers to shape depth and hierarchy.
- Do rely on neutrals for readable content areas and borders.

#### Don'ts
- Don't rely on saturated color for structure.
- Don't use excessive contrast shifts that feel harsh.

#### Best Practices
- Use near-black and soft off-white tones to avoid sterile visual flatness.
- Keep neutral steps visually distinct but not overly dramatic.

### Semantic Colors
#### Success
- Success 50: #ECFBF0
- Success 100: #D0F5DC
- Success 200: #A5E9B7
- Success 300: #74D78E
- Success 400: #45C266
- Success 500: #19A34A
- Success 600: #14813B
- Success 700: #0F612D
- Success 800: #0A4621
- Success 900: #072F16

#### Warning
- Warning 50: #FFF8E6
- Warning 100: #FFEAB3
- Warning 200: #FFD766
- Warning 300: #FFC133
- Warning 400: #FFAA00
- Warning 500: #D68A00
- Warning 600: #A86C00
- Warning 700: #7C5000
- Warning 800: #573800
- Warning 900: #3B2600

#### Error
- Error 50: #FDEDED
- Error 100: #FBCFCF
- Error 200: #F6A1A1
- Error 300: #EF6C6C
- Error 400: #E23D3D
- Error 500: #C81E1E
- Error 600: #A11818
- Error 700: #7A1212
- Error 800: #560D0D
- Error 900: #3A0909

#### Information
- Info 50: #EAF4FF
- Info 100: #D2E7FF
- Info 200: #A8D0FF
- Info 300: #78B6FF
- Info 400: #4B99FF
- Info 500: #1678F2
- Info 600: #115ECB
- Info 700: #0E489B
- Info 800: #0A356F
- Info 900: #08244A

#### Purpose
Semantic colors communicate system feedback, status, and informational states.

#### Usage Guidelines
- Use semantic colors only when the meaning is functional.
- Keep semantic usage consistent across forms, alerts, and status indicators.

#### Do's
- Do use semantic colors to improve clarity and trust.
- Do support state-based feedback with icons and labels.

#### Don'ts
- Don't use semantic colors as decorative accents.
- Don't combine multiple semantics in the same control unless necessary.

#### Best Practices
- Pair semantics with text or iconography for accessibility.
- Use tints for backgrounds and stronger values for text or emphasis.

### Surface Palette
- Surface 1: #FFFFFF / #0F141B
- Surface 2: #F8FAFC / #121821
- Surface 3: #EEF2F7 / #171E28
- Surface 4: #E6ECF3 / #1B2430

#### Purpose
Surfaces establish elevation and content grouping.

#### Usage Guidelines
- Use surfaces to create subtle layers between sections, cards, and controls.
- Keep the surface system minimal and predictable.

#### Do's
- Do use surface variance to support structure.
- Do keep contrast between adjacent surfaces subtle.

#### Don'ts
- Don't create too many surface tiers.
- Don't use surface changes for decorative novelty.

#### Best Practices
- Limit the system to a few reliable surface levels.
- Ensure the same surface logic works in both themes.

### Background Palette
- Background Light: #F5F7FA
- Background Dark: #090D14
- Background Soft: #EEF3F9
- Background Elevated: #FFFFFF / #11161D

#### Purpose
Background colors define the overall mood and canvas.

#### Usage Guidelines
- Use a soft, breathable background for light theme.
- Use a deep, elegant background for dark theme.

#### Do's
- Do keep backgrounds calm so content can breathe.
- Do use subtle gradients or atmospheric overlays if needed.

#### Don'ts
- Don't use flat, generic white-only or black-only canvases without tonal support.
- Don't make backgrounds visually louder than content.

#### Best Practices
- Keep background changes meaningful and sparse.
- Use them to frame key sections rather than every module.

### Border Palette
- Border Light: #E3E9F0 / #1D2632
- Border Medium: #CBD5E1 / #253040
- Border Strong: #A9B6C7 / #324054

#### Purpose
Borders create precision, separation, and structure.

#### Usage Guidelines
- Use borders to clarify boundaries in cards, forms, tables, and navigation.
- Keep border weight subtle.

#### Do's
- Do use borders to support layout clarity.
- Do use stronger borders only when necessary.

#### Don'ts
- Don't outline everything equally.
- Don't rely on shadows alone for separation.

#### Best Practices
- Pair borders with surface differences for layered clarity.
- Use border changes for interactive states.

### Text Palette
- Text Primary Light: #0B1220
- Text Primary Dark: #F7FAFC
- Text Secondary Light: #425067
- Text Secondary Dark: #C6D0DD
- Text Muted Light: #6B7789
- Text Muted Dark: #8C98AA
- Text Inverse: #FFFFFF

#### Purpose
Text colors establish reading hierarchy and accessibility.

#### Usage Guidelines
- Use primary text for key content and headings.
- Use secondary and muted text for supporting content.
- Use inverse text only on dark or high-contrast backgrounds.

#### Do's
- Do maintain strong contrast ratios.
- Do use text hierarchy deliberately.

#### Don'ts
- Don't use too many text shades in a single view.
- Don't reduce contrast to achieve subtlety.

#### Best Practices
- Keep typography highly legible at all sizes.
- Prefer subtle hierarchy changes over hard-to-read low contrast styling.

### Gradient Palette
- Gradient Primary: linear-gradient(135deg, #2F63E4 0%, #5CAB9C 100%)
- Gradient Midnight: linear-gradient(135deg, #0A0E14 0%, #182236 100%)
- Gradient Ember: linear-gradient(135deg, #FF8D1F 0%, #F56C00 100%)
- Gradient Aurora: linear-gradient(135deg, #244FC0 0%, #19A34A 100%)
- Gradient Soft: linear-gradient(180deg, rgba(47, 99, 228, 0.12) 0%, rgba(92, 171, 156, 0.08) 100%)

#### Purpose
Gradients add atmosphere, highlight moments, and introduce visual depth.

#### Usage Guidelines
- Use gradients sparingly and with purpose.
- Prefer subdued gradients over high-saturation effects.

#### Do's
- Do use gradients to create premium section backgrounds or hero treatments.
- Do keep gradient transitions smooth and controlled.

#### Don'ts
- Don't use gradients as a default background for everything.
- Don't combine multiple loud gradients in one view.

#### Best Practices
- Use gradients as a brand accent, not a layout crutch.
- Keep gradient overlays subtle enough to preserve readability.

## 4. Dark Theme

### Purpose
Dark theme should feel immersive, premium, and technically confident.

### Theme Values
- App Background: #090D14
- Elevated Background: #11161D
- Surface: #121821
- Surface Raised: #171E28
- Border: #253040
- Primary Text: #F7FAFC
- Secondary Text: #C6D0DD
- Muted Text: #8C98AA
- Primary Action: #5E87F7
- Accent: #FF8D1F

### Usage Guidelines
- Use dark theme for depth, contrast, and premium mood.
- Ensure surface layering is still visible in dark mode.

### Do's
- Do keep backgrounds rich and not pure black.
- Do preserve legibility and contrast.
- Do soften bright colors slightly in dark mode.

### Don'ts
- Don't rely on pure white on pure black.
- Don't flatten all elements into the same dark tone.

### Best Practices
- Use subtle elevation and tonal changes to preserve hierarchy.
- Test dark surfaces under low-light conditions.

## 5. Light Theme

### Purpose
Light theme should feel airy, editorial, and calm while maintaining premium polish.

### Theme Values
- App Background: #F5F7FA
- Elevated Background: #FFFFFF
- Surface: #F8FAFC
- Surface Raised: #EEF2F7
- Border: #E3E9F0
- Primary Text: #0B1220
- Secondary Text: #425067
- Muted Text: #6B7789
- Primary Action: #2F63E4
- Accent: #F56C00

### Usage Guidelines
- Use light theme for readability and broad accessibility.
- Preserve enough tonal separation to avoid a flat enterprise feel.

### Do's
- Do make light surfaces feel warm rather than sterile.
- Do use shadows and borders with restraint.

### Don'ts
- Don't make the background stark white everywhere.
- Don't overuse bright accent blocks.

### Best Practices
- Keep the light theme soft and spacious.
- Use neutral elevation to guide the eye.

## 6. Typography System

### Purpose
Typography is the primary brand voice. It should communicate confidence, precision, and a modern product sensibility.

### Typography Direction
- Display and hero text should feel bold, editorial, and clean.
- Body text should be highly readable and calm.
- Technical text should remain clear and distinct.

### Font Stack Strategy
- Display / Hero: A refined sans with strong structure and warmth
- Body: A highly legible modern sans
- Code: A mono font with clear character distinction

### Display
- Size Range: 56–96px
- Weight: 700–800
- Line Height: 0.95–1.05

#### Purpose
Display typography is reserved for marquee statements and key brand moments.

#### Usage Guidelines
- Use display only on high-impact hero messaging.
- Keep line lengths short.

#### Do's
- Do use display to create immediate attention.
- Do keep display copy concise.

#### Don'ts
- Don't use display styles for long paragraphs.
- Don't overload pages with too much oversized text.

#### Best Practices
- Use display sparingly for strategic emphasis.
- Pair it with generous spacing.

### Hero
- Size Range: 40–64px
- Weight: 650–750
- Line Height: 1.0–1.1

#### Purpose
Hero typography establishes the page-level thesis.

#### Usage Guidelines
- Use for primary headlines on major landing pages.

#### Do's
- Do make hero text instantly understandable.
- Do keep heroes scannable.

#### Don'ts
- Don't write abstract or overly poetic hero lines.
- Don't make hero text too long.

#### Best Practices
- Pair hero text with a clear subhead and CTA.

### H1–H6
- H1: 40–56px / 700 / 1.1
- H2: 32–40px / 650 / 1.15
- H3: 24–28px / 600 / 1.2
- H4: 20–22px / 600 / 1.25
- H5: 18px / 600 / 1.3
- H6: 16px / 600 / 1.35

#### Purpose
Heading scales create document hierarchy and content rhythm.

#### Usage Guidelines
- Use a consistent vertical rhythm.
- Ensure headings map clearly to content sections.

#### Do's
- Do keep heading order semantic.
- Do use heading size to communicate structure.

#### Don'ts
- Don't skip levels for visual convenience.
- Don't use the same style for multiple hierarchy levels.

#### Best Practices
- Use headings to support scanning and accessibility.
- Keep each section title specific and action-oriented.

### Body
- Body Large: 18px / 1.6
- Body Default: 16px / 1.6
- Body Small: 14px / 1.5

#### Purpose
Body text supports explanation, context, and storytelling.

#### Usage Guidelines
- Use Body Default for most content.
- Use Body Large for intro copy and key narratives.

#### Do's
- Do prioritize readability over compactness.
- Do keep line lengths comfortable.

#### Don'ts
- Don't compress body text too tightly.
- Don't use body text in all caps.

#### Best Practices
- Use subtle typographic contrast to support hierarchy.
- Keep paragraphs short where possible.

### Caption
- Size: 12–13px
- Weight: 500
- Line Height: 1.4

#### Purpose
Caption text supports metadata, hints, and utility information.

#### Usage Guidelines
- Use captions for timestamps, labels, helper text, and ancillary context.

#### Do's
- Do keep captions concise.
- Do use captions where secondary information is required.

#### Don'ts
- Don't let captions become the primary reading mode.

#### Best Practices
- Keep caption contrast sufficient for readability.

### Label
- Size: 12–14px
- Weight: 600–700
- Letter Spacing: Slightly increased

#### Purpose
Labels support controls, chips, and small UI affordances.

#### Usage Guidelines
- Use labels in forms, badges, tags, and metadata patterns.

#### Do's
- Do keep labels short and direct.
- Do use labels consistently across components.

#### Don'ts
- Don't overload labels with explanatory copy.

#### Best Practices
- Use uppercase sparingly and only when it improves scanning.

### Button
- Size: 14–16px
- Weight: 600
- Line Height: 1

#### Purpose
Button typography supports action clarity.

#### Usage Guidelines
- Keep button labels short and outcome-oriented.

#### Do's
- Do use verbs for actions.
- Do keep button text easy to scan.

#### Don'ts
- Don't use overly long button labels.

#### Best Practices
- Make buttons feel decisive and readable.

### Code
- Size: 13–14px
- Weight: 500
- Line Height: 1.5

#### Purpose
Code typography is for technical labels, tokens, identifiers, and small code snippets.

#### Usage Guidelines
- Use code styling only when the content is genuinely technical.

#### Do's
- Do use code font for tokens, examples, and system references.
- Do keep code blocks readable.

#### Don'ts
- Don't overuse monospace for decorative effect.

#### Best Practices
- Use code typography to reinforce technical credibility.

## 7. Spacing System

### Purpose
Spacing creates rhythm, separation, and visual calm.

### Scale
Use a consistent 8px base scale:
- 4
- 8
- 12
- 16
- 20
- 24
- 32
- 40
- 48
- 64
- 80
- 96
- 120

### Usage Guidelines
- Use smaller increments for internal control spacing.
- Use larger increments for section spacing and layout breathing room.

### Do's
- Do maintain consistent spacing relationships across components.
- Do increase spacing as content complexity increases.

### Don'ts
- Don't mix arbitrary spacing values.
- Don't compress large sections too tightly.

### Best Practices
- Use the spacing scale as a system, not an approximation.
- Prefer more whitespace over clutter.

## 8. Layout System

### Purpose
The layout system governs structure, hierarchy, and composition across the product.

### Usage Guidelines
- Use a modular section-based layout model.
- Align content to a central column when emphasis is needed.
- Allow full-width sections only for high-impact hero or atmospheric treatments.

### Do's
- Do create clean content bands.
- Do vary section density based on intent.

### Don'ts
- Don't use chaotic or inconsistent section widths.
- Don't mix too many layout modes in one page.

### Best Practices
- Use visual rhythm to move users through the story.
- Keep layouts predictable enough to feel trustworthy.

## 9. Grid System

### Purpose
The grid system provides responsive alignment and structure.

### Structure
- Desktop: 12-column grid
- Tablet: 8-column grid
- Mobile: 4-column grid

### Usage Guidelines
- Use the grid for all major page compositions.
- Keep gutters and margins aligned to the spacing scale.

### Do's
- Do use the grid to maintain hierarchy and balance.
- Do let content breathe within grid constraints.

### Don'ts
- Don't break the grid without a clear reason.
- Don't use overcomplicated nested grids.

### Best Practices
- Keep grid alignment consistent across sections and pages.
- Use asymmetry intentionally, not randomly.

## 10. Breakpoints

### Purpose
Breakpoints ensure the interface adapts gracefully across devices.

### Recommended Breakpoints
- xs: 360px
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px
- 2xl: 1536px

### Usage Guidelines
- Design mobile-first.
- Adjust spacing, stacking, and hierarchy at each breakpoint rather than only scaling values.

### Do's
- Do prioritize readability and touch ergonomics on small screens.
- Do keep content order meaningful across breakpoints.

### Don'ts
- Don't create breakpoint-specific layouts that behave like separate products.

### Best Practices
- Test at real device widths.
- Ensure CTA hierarchy remains clear everywhere.

## 11. Container Sizes

### Purpose
Container sizes limit line length and keep content readable.

### Recommended Sizes
- Content Narrow: 640px
- Content Default: 768px
- Content Wide: 1024px
- Content Extra Wide: 1200px
- Full Bleed: 100%

### Usage Guidelines
- Use narrow containers for editorial content.
- Use wider containers for grids, dashboards, and visual showcases.

### Do's
- Do keep text readable with constrained widths.
- Do use full-bleed only for intentional moments.

### Don'ts
- Don't allow long lines of text.
- Don't stretch every section to the full viewport.

### Best Practices
- Match container width to content purpose.
- Keep composition intentional and calm.

## 12. Border Radius Scale

### Purpose
Border radius defines softness and personality.

### Scale
- None: 0
- Small: 6px
- Medium: 10px
- Large: 14px
- XL: 20px
- Pill: 999px

### Usage Guidelines
- Use medium and large radii most often.
- Use pill shapes for badges, tags, and compact buttons.

### Do's
- Do use radius to soften technical precision.
- Do keep the system consistent.

### Don'ts
- Don't mix highly rounded and ultra-sharp treatments randomly.

### Best Practices
- Use rounded corners as a signature detail, not a gimmick.

## 13. Elevation & Shadow System

### Purpose
Elevation communicates depth, focus, and interaction.

### Shadow Scale
- Shadow 1: subtle surface lift
- Shadow 2: card emphasis
- Shadow 3: modal or overlay depth
- Shadow 4: maximum emphasis for temporary overlays

### Usage Guidelines
- Use shadows sparingly.
- Combine shadow with border and surface contrast.

### Do's
- Do use shadows to support layering.
- Do keep shadows soft and believable.

### Don'ts
- Don't use heavy blurry shadows that feel dated.
- Don't rely on shadow alone for separation.

### Best Practices
- Shadows should feel like light, not decoration.
- Preserve subtlety in both themes.

## 14. Iconography Guidelines

### Purpose
Icons support fast scanning, clarity, and emotional tone.

### Usage Guidelines
- Use consistent stroke weight and optical sizing.
- Prefer simple, modern line icons.
- Use icons to clarify actions, states, and categories.

### Do's
- Do use icons when they add meaning.
- Do keep icon style consistent across the system.

### Don'ts
- Don't mix icon styles.
- Don't use icons as decorative fillers.

### Best Practices
- Match icon complexity to content importance.
- Keep icons legible at small sizes.

## 15. Illustration Guidelines

### Purpose
Illustrations can add warmth and uniqueness when used sparingly.

### Usage Guidelines
- Use illustrations only where they clarify complex concepts or add brand texture.
- Keep them abstract, clean, and structurally aligned with the system.

### Do's
- Do use illustrations to explain workflows or community energy.
- Do keep color and linework consistent.

### Don'ts
- Don't use cartoonish or mascot-driven visuals.
- Don't add illustrations where content already provides clarity.

### Best Practices
- Treat illustration as a secondary storytelling tool.
- Keep it brand-aligned and minimal.

## 16. Photography Guidelines

### Purpose
Photography should make the community feel real, active, and credible.

### Usage Guidelines
- Favor authentic builder moments over staged stock imagery.
- Show people collaborating, presenting, prototyping, and building.
- Capture both group energy and focused individual work.

### Do's
- Do use real community photography where possible.
- Do favor natural light and real environments.

### Don'ts
- Don't use generic office stock photos.
- Don't use overly posed images that feel fake.

### Best Practices
- Prioritize sincerity and context over perfection.
- Use images that prove HackUnion is alive.

## 17. Imagery Style

### Purpose
Imagery defines the emotional texture of the product.

### Style Direction
- Premium
- Documentary
- Human
- Technical
- Energetic
- Unforced

### Usage Guidelines
- Keep imagery sharp and intentional.
- Use cropped compositions that support the layout.

### Do's
- Do use imagery to reinforce trust and community.
- Do preserve visual consistency through tone and editing.

### Don'ts
- Don't use overly saturated or artificial imagery.
- Don't make visuals feel like generic event coverage.

### Best Practices
- Curate imagery as part of product strategy.
- Use each image to reinforce the builder-first narrative.

## 18. Button System

### Purpose
Buttons drive action and define conversion hierarchy.

### Variants
- Primary
- Secondary
- Tertiary
- Ghost
- Destructive

### Sizes
- Small
- Medium
- Large

### States
- Default
- Hover
- Active
- Focus
- Disabled
- Loading

### Usage Guidelines
- Use only one primary button style per page section.
- Map button emphasis to user intent.
- Keep labels direct and action-oriented.

### Do's
- Do use primary buttons for the most important action.
- Do maintain clear spacing and touch targets.
- Do show loading states during asynchronous actions.

### Don'ts
- Don't overload a view with competing primary actions.
- Don't use button styles inconsistently across pages.

### Best Practices
- Keep button hierarchy obvious.
- Use buttons to reduce ambiguity, not create it.

## 19. Card System

### Purpose
Cards organize content into digestible units.

### Variants
- Default content card
- Featured card
- Interactive card
- Data/stat card
- Media card
- Elevated card

### Usage Guidelines
- Use cards for projects, stories, experiences, and partner highlights.
- Keep cards consistent in spacing, typography, and metadata placement.

### Do's
- Do use cards to support scanning.
- Do maintain consistent header, body, and footer regions.

### Don'ts
- Don't create cards with unrelated internal layouts.
- Don't use cards for every type of content indiscriminately.

### Best Practices
- Cards should be easy to scan and compare.
- Use content hierarchy within cards carefully.

## 20. Badge System

### Purpose
Badges communicate status, category, and lightweight metadata.

### Variants
- Neutral
- Primary
- Secondary
- Accent
- Success
- Warning
- Info

### Usage Guidelines
- Use badges for labels like featured, live, new, open source, or partner.
- Keep text short.

### Do's
- Do use badges to reduce scanning effort.
- Do keep them visually restrained.

### Don'ts
- Don't stack too many badges on one element.
- Don't use badge color without semantic meaning.

### Best Practices
- Use badges to create quick recognition.
- Keep badge vocabulary consistent.

## 21. Tag System

### Purpose
Tags support filtering, categorization, and topical context.

### Usage Guidelines
- Use tags for topics, formats, and audience grouping.
- Support tag-based discovery where content volume warrants it.

### Do's
- Do keep tags short and searchable.
- Do use tags consistently across blog, projects, and resources.

### Don'ts
- Don't over-tag content.
- Don't treat tags like decorative chips.

### Best Practices
- Build a controlled vocabulary.
- Use tags to improve navigation and SEO.

## 22. Form Components

### Purpose
Forms collect interest, inquiries, and community actions.

### Components
- Text input
- Email input
- Select
- Checkbox
- Radio group
- Text area
- File upload if needed later
- Submit button
- Inline validation messages

### Usage Guidelines
- Keep forms short.
- Label every field clearly.
- Use helper text only when needed.

### Do's
- Do validate clearly and politely.
- Do support keyboard and screen reader use.

### Don'ts
- Don't ask for unnecessary information.
- Don't hide errors.

### Best Practices
- Ask only for what is needed to reduce friction.
- Preserve progress if forms are long.

## 23. Navigation Components

### Purpose
Navigation helps users orient and move through the site.

### Components
- Header navigation
- Dropdown or grouped navigation if required
- Mobile drawer navigation
- CTA buttons in navigation
- Breadcrumbs on deep pages

### Usage Guidelines
- Keep navigation labels direct and intent-based.
- Prioritize the highest-value paths.

### Do's
- Do keep navigation shallow.
- Do maintain a consistent active state.

### Don'ts
- Don't use clever but unclear labels.
- Don't bury critical paths behind excessive submenus.

### Best Practices
- Navigation should reduce decision time.
- Keep the current location obvious at all times.

## 24. Footer Components

### Purpose
The footer provides secondary navigation, trust signals, and utility access.

### Components
- Brand block
- Section link columns
- Legal links
- Social or ecosystem links if active
- Final CTA or contact prompt

### Usage Guidelines
- Use the footer as support, not as a primary decision layer.
- Keep it structured and easy to scan.

### Do's
- Do include legal and trust pages.
- Do keep footer links organized by purpose.

### Don'ts
- Don't turn the footer into a dump of every page.
- Don't add inactive social links.

### Best Practices
- Use the footer to reinforce brand credibility.
- Keep footer content concise and useful.

## 25. Modal Components

### Purpose
Modals capture focused tasks without full navigation.

### Usage Guidelines
- Use modals sparingly for confirmations or compact interactions.
- Keep modal content short and specific.

### Do's
- Do provide a clear close action.
- Do trap focus correctly.

### Don'ts
- Don't use modals for complex long-form tasks.
- Don't stack modals.

### Best Practices
- Prefer pages or drawers for more substantial flows.
- Keep modal transitions subtle.

## 26. Tooltip Components

### Purpose
Tooltips provide brief contextual help.

### Usage Guidelines
- Use only when the meaning is not obvious from the label.
- Keep tooltip content short.

### Do's
- Do ensure keyboard and touch alternatives where needed.
- Do keep tooltip behavior predictable.

### Don'ts
- Don't rely on tooltips for critical information.
- Don't make hover the only way to access essential meaning.

### Best Practices
- Use tooltips to clarify, not explain everything.

## 27. Alert Components

### Purpose
Alerts communicate important system or content-level messages.

### Variants
- Success
- Info
- Warning
- Error

### Usage Guidelines
- Use alerts for feedback, system status, or important announcements.
- Keep them concise and actionable.

### Do's
- Do pair alerts with clear language.
- Do keep severity aligned to the message.

### Don'ts
- Don't overuse alerts for ordinary content.
- Don't use alarming styles for minor notes.

### Best Practices
- Keep alerts visible but not disruptive.
- Use clear hierarchy and icon support.

## 28. Accordion Components

### Purpose
Accordions organize dense information into collapsible sections.

### Usage Guidelines
- Use for FAQs, detailed descriptions, and nested content.
- Ensure only one question or theme per panel.

### Do's
- Do keep labels direct.
- Do make expand/collapse state obvious.

### Don'ts
- Don't hide essential page content inside accordions.
- Don't use accordions to compensate for poor page structure.

### Best Practices
- Use accordions to reduce scanning load.
- Keep motion minimal and controlled.

## 29. Timeline Components

### Purpose
Timelines show progression, history, milestones, or event sequences.

### Usage Guidelines
- Use for community journeys, program phases, or roadmap storytelling.
- Keep labels concise and chronological.

### Do's
- Do keep the sequence clear.
- Do combine with dates or relative stages when helpful.

### Don'ts
- Don't make timelines overly dense.
- Don't use timelines for content that is not sequential.

### Best Practices
- Use timelines to explain movement and growth.
- Maintain strong visual rhythm.

## 30. Gallery Components

### Purpose
Galleries showcase images, moments, or project visuals.

### Usage Guidelines
- Use galleries for experiences, community moments, and curated imagery.
- Keep captions meaningful.

### Do's
- Do make galleries easy to scan.
- Do support consistent aspect ratios where possible.

### Don'ts
- Don't use galleries for low-value or repetitive visuals.
- Don't make browsing frustrating on mobile.

### Best Practices
- Curate aggressively.
- Prioritize quality over quantity.

## 31. Testimonial Components

### Purpose
Testimonials provide social proof and reduce risk.

### Usage Guidelines
- Use testimonials from builders, partners, or community members.
- Keep the quote authentic and specific.

### Do's
- Do include context for who is speaking.
- Do keep testimonials concise.

### Don'ts
- Don't use generic praise without evidence.
- Don't overstack testimonials in one section.

### Best Practices
- Prefer outcome-driven quotes.
- Use testimonials to support major decisions.

## 32. Statistics Components

### Purpose
Statistics communicate scale, momentum, and trust.

### Usage Guidelines
- Use stats sparingly and only when meaningful.
- Pair numbers with context so they are not empty signals.

### Do's
- Do use stats to support claims.
- Do keep visual hierarchy strong.

### Don'ts
- Don't invent vanity metrics.
- Don't overwhelm pages with metric walls.

### Best Practices
- Use stats to reinforce proof points.
- Make numbers easy to understand at a glance.

## 33. Section Header Components

### Purpose
Section headers organize page narrative and orient users.

### Usage Guidelines
- Use a consistent section header pattern across the site.
- Include optional eyebrow, title, description, and CTA.

### Do's
- Do make section titles specific.
- Do use headers to guide scanning.

### Don'ts
- Don't use vague headers that hide the content purpose.
- Don't vary section header structure without reason.

### Best Practices
- Keep section headers concise and actionable.
- Use them to reinforce page rhythm.

## 34. CTA Components

### Purpose
CTA components drive conversion and progression.

### Variants
- Inline CTA
- Section CTA band
- Hero CTA
- Card CTA
- Footer CTA
- Sticky CTA if needed later

### Usage Guidelines
- Align CTA style with intent and stage in the funnel.
- Use one primary action and one secondary action where appropriate.

### Do's
- Do keep CTAs clear and direct.
- Do repeat CTAs strategically across long pages.

### Don'ts
- Don't use too many competing CTAs.
- Don't hide the main action in body copy.

### Best Practices
- Make CTAs feel like the natural next step.
- Use supporting text to reduce hesitation.

## 35. Animation Principles

### Purpose
Animation adds clarity, polish, and perceived quality.

### Principles
- Animate with purpose.
- Favor subtle transitions over showy effects.
- Use motion to support hierarchy and causality.

### Do's
- Do animate state changes and entry moments.
- Do keep motion consistent.

### Don'ts
- Don't animate just because the system can.
- Don't overextend motion duration.

### Best Practices
- Use motion to guide attention.
- Make animations feel like product behavior, not theater.

## 36. Motion Guidelines

### Purpose
Motion guidelines define how animations should behave across the interface.

### Usage Guidelines
- Use short, smooth easing curves.
- Keep entrance and exit behavior consistent.
- Support reduced-motion preferences.

### Do's
- Do use motion to confirm interactions.
- Do keep transitions under control.

### Don'ts
- Don't make motion distract from content.
- Don't use inconsistent animation languages.

### Best Practices
- Use motion sparingly for premium effect.
- Keep motion meaningfully tied to interaction.

## 37. Scroll Behavior

### Purpose
Scroll behavior should feel natural and predictable.

### Usage Guidelines
- Use standard scrolling as the default.
- Avoid aggressive parallax or movement that harms readability.

### Do's
- Do preserve context while scrolling.
- Do make long content easy to navigate.

### Don'ts
- Don't trap scroll.
- Don't create disorienting scroll-linked effects.

### Best Practices
- Use scroll-triggered reveals only when they add clarity.
- Respect user control.

## 38. Hover States

### Purpose
Hover states communicate affordance and interactivity.

### Usage Guidelines
- Use subtle changes in color, elevation, or underline behavior.
- Keep hover states consistent across clickable surfaces.

### Do's
- Do make interactive elements feel responsive.
- Do keep hover feedback fast and clear.

### Don'ts
- Don't use hover effects that look flashy or unstable.
- Don't depend on hover for essential information.

### Best Practices
- Use hover to reinforce confidence, not novelty.

## 39. Focus States

### Purpose
Focus states support keyboard navigation and accessibility.

### Usage Guidelines
- Provide strong visible focus indicators on all interactive elements.
- Use focus styles that are clearly distinct from hover.

### Do's
- Do ensure focus visibility in both themes.
- Do make focus states consistent and easy to see.

### Don'ts
- Don't remove outlines without replacing them.
- Don't make focus too subtle to be useful.

### Best Practices
- Treat focus as a core design feature, not a compliance afterthought.

## 40. Loading States

### Purpose
Loading states communicate progress and avoid uncertainty.

### Usage Guidelines
- Use skeletons or subtle progress indicators for content loading.
- Match loading patterns to the type of content being fetched.

### Do's
- Do keep loading states calm and informative.
- Do preserve layout stability where possible.

### Don'ts
- Don't use jarring spinners everywhere.
- Don't let content jump as it loads.

### Best Practices
- Make waiting feel brief and intentional.
- Use skeletons that reflect the final layout.

## 41. Empty States

### Purpose
Empty states guide users when no content is present.

### Usage Guidelines
- Explain why the state is empty.
- Offer a next step or CTA.

### Do's
- Do make empty states helpful.
- Do align them with the page purpose.

### Don'ts
- Don't leave empty areas unexplained.
- Don't make empty states feel like dead ends.

### Best Practices
- Use empty states to recover momentum.
- Make the next action obvious.

## 42. Error States

### Purpose
Error states explain problems clearly and help users recover.

### Usage Guidelines
- Use human-readable language.
- Tell users what happened and what to do next.

### Do's
- Do keep errors specific and constructive.
- Do preserve user input whenever possible.

### Don'ts
- Don't use technical jargon in user-facing errors.
- Don't blame the user.

### Best Practices
- Pair errors with recovery actions.
- Keep the tone calm and respectful.

## 43. Accessibility Guidelines

### Purpose
Accessibility is mandatory and must be built into every decision.

### Standards
- Target WCAG 2.2 AA alignment.
- Ensure keyboard access for all interactions.
- Maintain strong contrast ratios.
- Use semantic structure and accessible names.
- Support reduced-motion preferences.

### Do's
- Do design for screen readers, keyboard users, and low-vision users.
- Do test with real accessibility scenarios.

### Don'ts
- Don't rely on color alone.
- Don't create inaccessible hover-only interactions.

### Best Practices
- Bake accessibility into the design review process.
- Treat inclusive design as part of premium quality.

## 44. Responsive Design Principles

### Purpose
Responsive design ensures the system works beautifully across device sizes.

### Usage Guidelines
- Reflow content instead of simply shrinking it.
- Prioritize content order and touch targets on small screens.

### Do's
- Do preserve hierarchy on mobile.
- Do simplify layouts when necessary.

### Don'ts
- Don't reduce all content to the desktop layout in miniature.
- Don't ignore mobile reading comfort.

### Best Practices
- Design mobile as a first-class experience.
- Keep interactions accessible and ergonomic.

## 45. Performance Guidelines

### Purpose
Performance is part of the design system because visual choices affect speed and responsiveness.

### Usage Guidelines
- Prefer lightweight components.
- Limit unnecessary motion and decoration.
- Use efficient imagery and minimal visual overhead.

### Do's
- Do keep the interface lean.
- Do avoid expensive effects unless they matter.

### Don'ts
- Don't add visual complexity that does not improve outcomes.
- Don't use large assets without restraint.

### Best Practices
- Design for perceived speed as well as actual speed.
- Favor simplicity that scales.

## 46. Naming Conventions

### Purpose
Naming conventions support clarity across design, content, and engineering.

### Usage Guidelines
- Use plain, descriptive names.
- Keep names aligned across design artifacts and implementation.

### Do's
- Do prefer direct names like primary, secondary, featured, and default.
- Do keep component names stable.

### Don'ts
- Don't use whimsical or ambiguous names for foundational patterns.
- Don't rename common primitives unnecessarily.

### Best Practices
- Use naming that makes the system easier to maintain.
- Keep names understandable to design and engineering teams alike.

## 47. CSS Architecture

### Purpose
CSS architecture should support modularity, reuse, and maintainability.

### Usage Guidelines
- Use token-driven styles.
- Keep component styles isolated and predictable.
- Avoid one-off overrides unless necessary.

### Do's
- Do structure styles around reusable patterns.
- Do keep tokens centralized.

### Don'ts
- Don't duplicate values across components.
- Don't build a sprawling cascade of exceptions.

### Best Practices
- Treat the style system as infrastructure.
- Keep the architecture scalable for future product growth.

## 48. Component Naming Standards

### Purpose
Component naming standards ensure shared understanding across the product team.

### Usage Guidelines
- Name components by purpose, not appearance.
- Use consistent suffixes for variants and wrappers where needed.

### Do's
- Do name by function or role.
- Do keep names concise.

### Don'ts
- Don't name components after one visual instance.
- Don't create duplicate components for small stylistic differences.

### Best Practices
- Prefer composable primitives with variant control.
- Use names that survive future product expansion.

## 49. UI Consistency Rules

### Purpose
Consistency builds trust, reduces cognitive load, and makes the product feel intentional.

### Usage Guidelines
- Use the same spacing, radius, typography, and interaction patterns across equivalent surfaces.
- Preserve consistent hierarchy for actions and metadata.

### Do's
- Do reuse patterns across pages.
- Do keep visual meaning stable.

### Don'ts
- Don't create inconsistent button styles or section spacing.
- Don't let pages drift into separate visual languages.

### Best Practices
- Build once and reuse everywhere.
- Review new UI against existing patterns before introducing variation.

## 50. Future Expansion Guidelines

### Purpose
Future expansion guidelines ensure the system can grow without losing coherence.

### Usage Guidelines
- Add new components only when there is a recurring need.
- Extend existing patterns before inventing new ones.
- Keep new elements aligned with the same tokens and principles.

### Do's
- Do create flexible variants rather than isolated exceptions.
- Do protect the core system as the product scales.

### Don'ts
- Don't introduce new visual languages for new pages.
- Don't create features that bypass the design system.

### Best Practices
- Use the design system as a platform, not a static file.
- Keep future expansion tied to the builder-first identity.

## Closing Standard
Every page and component should reinforce the same message: HackUnion is a premium, modern, builder-first technology community where people come to build, collaborate, and grow.
