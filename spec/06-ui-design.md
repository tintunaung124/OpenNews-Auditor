# OpenNews Auditor — Editorial Noir UI Design

Status: approved as a design-test direction. Production approval is blocked until the Section 14 prototype checks pass.

Pending review items:

- Raise `ink-500` and focus-ring contrast to accessible values.
- Set a larger minimum size for utility text.
- Define and test the font-loading plan.
- Add designed error and empty states.
- Preserve every current audit function during the prototype.

This specification defines the visual system for the OpenNews Auditor redesign. It is intentionally grounded in the two supplied references: a 1940s broadsheet with theatrical editorial hierarchy, and a weathered noir poster built from framed panels, dramatic imagery, and a limited sepia/black/red palette.

The product is a fact-checking instrument. The visual language may feel collectible and memorable, but the evidence must remain faster to scan than the decoration is to admire.

## 0. Poster revision (current direction)

The prototype now leans further toward the noir poster reference. Where this section conflicts with a later one, this section wins. Sections 8 (product functions) and 12 (accessibility) are unchanged.

- **Palette:** `paper-100` `#C6A97C` (kraft page), `paper-200` `#B9996A`, `paper-300` `#D8C298` (text on dark, input fill), `ink-900` `#0C0B0A`, `ink-500` `#3D3022`, `night-800` `#171411`, `oxblood-700` `#5C1613`, `oxblood-500` `#C8493B` (rules and focus on dark), `olive-700` `#2F3A1C`.
- **Type:** Anton for the wordmark and score, League Gothic for headings, Oswald for labels, Source Serif 4 for reading text. The mono face is retired.
- **Color use:** oxblood is also the primary action and poster accent. Verdicts stay distinguishable by text label and by stamp style: filled, outlined, or dashed.
- **Layout:** worn wordmark, oxblood notice, and searchlight panel on top; a three-column poster mosaic around the URL form; the report at full width below. DOM order puts the form and report before the decorative panels, which is also the mobile order.
- **Artwork:** original scenes in `frontend/art/`: a reporter in a fedora, a night city, and a winged pen nib. Batman, the bat emblem, and other protected reference imagery remain excluded.
- **Performance:** scenes are pre-rendered WebP because live SVG noise filters painted late.

## 1. Reference study

### Shared patterns

- **Editorial authority:** large mastheads, compact metadata, assertive headlines, and visible issue/date lines make the artifact feel published rather than generated.
- **A controlled frame:** both references sit inside a strong outer boundary. The frame turns a collection of content into one coherent object.
- **Modular storytelling:** the page is divided into panels of unequal size. One dominant story/image anchors the composition while smaller blocks provide context.
- **Hard rules and separators:** horizontal rules, inset borders, and gutters create hierarchy without relying on cards with rounded corners or soft shadows.
- **High-contrast type:** condensed display lettering carries the voice; smaller serif or slab text carries explanation and captions.
- **Material imperfection:** paper grain, ink wear, halftone, scratches, and imperfect registration create the sense of a physical artifact.
- **Selective accent color:** the Daily Whisker is almost black and cream; the Batman poster adds a muted oxblood. Color is a signal, not a surface treatment.

### Difference worth preserving

The broadsheet is **informational and playful**: many small columns, explicit labels, captions, and a central illustration. The noir poster is **atmospheric and cinematic**: fewer larger panels, stronger shadow, and red used for danger or emphasis. OpenNews Auditor should combine them as follows:

- Use the broadsheet’s disciplined reading order for audit results.
- Use the poster’s mood for the shell, empty states, and featured evidence.
- Never let grain, illustration, or dramatic scale reduce contrast or hide a verdict.

## 2. Design directions considered

The design space was narrowed to three viable directions before selecting the system below.

| Direction | Strength | Risk | Decision |
| --- | --- | --- | --- |
| **Pure broadsheet** | Best scanability; naturally supports claims, sources, and metadata | Can feel whimsical or too light for contradictory evidence | Keep the grid and editorial hierarchy |
| **Pure noir poster** | Strong emotional identity; excellent for landing and empty states | Large panels and dramatic type can obscure dense evidence | Keep the atmosphere and framed composition |
| **Editorial noir** | Combines trust, narrative, and a memorable visual object | Requires restraint around texture and display typography | **Selected** |

The selected direction wins because the user’s core loop is: paste a URL → understand the verdict → inspect claims → inspect sources. It gives that loop a clear newspaper-like order while making the experience feel authored and distinctive.

## 3. Design language

### Product character

The interface should feel like a late-night newsroom assembling a front page from evidence: observant, skeptical, tactile, and calm under pressure.

Use language such as “Edition,” “Filed,” “Evidence desk,” “Claim report,” and “Source notes” as light editorial framing. Keep the actual verdict language plain: “Supported,” “Partially supported,” “Contradicted,” and “Unverified.”

Avoid a detective roleplay that implies certainty or sensationalizes misinformation. The product audits claims; it does not prosecute people.

### Core rules

1. **Content is the artifact.** Texture and ornament sit behind or beside text; never over text.
2. **One dominant headline per view.** Supporting labels should be visibly smaller.
3. **Rules before containers.** Prefer an editorial divider or framed section to a stack of rounded cards.
4. **Every color has a job.** Cream is the page, black is authority, oxblood is risk, and olive is positive evidence.
5. **Evidence must be inspectable.** Every verdict exposes its reasoning and source links without requiring a visual puzzle.
6. **Density is intentional.** Dense desktop layouts open into one-column reading on mobile; they do not simply shrink.
7. **Imperfection is decorative, not semantic.** No texture or animation may carry meaning by itself.

## 4. Color system

The default mode is warm paper. A dark “night desk” mode may be added later, but it should reuse the same semantic colors rather than introduce a second brand.

### Base palette

| Token | Hex | Use |
| --- | --- | --- |
| `paper-100` | `#F1E7D1` | Main page background |
| `paper-200` | `#D9C7A5` | Panel fill, subtle contrast |
| `paper-300` | `#B79D73` | Disabled controls, low-priority rules |
| `ink-900` | `#171512` | Primary text and strongest borders |
| `ink-700` | `#39332A` | Body text, secondary borders |
| `ink-500` | `#5E5141` | Metadata, captions, supporting copy; chosen for contrast on paper |
| `night-900` | `#111313` | Dark image/panel ground |
| `night-800` | `#1B1B19` | Dark section fill |
| `oxblood-700` | `#702F2B` | Contradiction, warning, selected emphasis |
| `oxblood-500` | `#9B4A3F` | Warning tint and active accents |
| `olive-700` | `#4F5A3D` | Supported evidence and positive signal |
| `yellow-300` | `#C9A44C` | Decorative editorial highlight only; do not use for focus |
| `focus-ink` | `#6B4D0E` | Keyboard focus ring for paper and other light surfaces |
| `focus-paper` | `#F1E7D1` | Keyboard focus ring for `night-900`, `night-800`, and image panels |

### Application rules

- Body text must meet WCAG AA contrast against its surface.
- Use `oxblood-700` for “Contradicted” or a material warning, never as a general brand gradient.
- Use `olive-700` for “Supported,” not bright green. It should feel like a rubber stamp, not a success dashboard.
- Use `ink-500` only for supporting text that meets the tested contrast target on its actual background. Do not place it on `paper-300` or textured image areas.
- Use `focus-ink` for focus indicators on paper and other light surfaces.
- Use `focus-paper` for focus indicators on dark or image panels. The decorative `yellow-300` is not a focus color.
- Never use a full-page gradient. If a tint is needed, use a flat paper variation or an image overlay.
- Texture opacity: 2–6% for paper grain; 8–12% maximum for a hero or poster panel.

## 5. Typography

Typography carries most of the reference character. Load fonts locally or through the project’s approved font strategy; provide system fallbacks.

### Roles

- **Masthead / display:** `Fraunces`, `DM Serif Display`, or a bundled high-contrast serif. Use for the OpenNews name, hero headlines, and feature statements. It should echo the broadsheet’s theatrical masthead without imitating a specific publication.
- **Condensed headline:** `Roboto Condensed`, `Barlow Condensed`, or a bundled condensed grotesk. Use for uppercase section titles, score verdicts, and panel headlines.
- **Reading text:** `Source Serif 4`, `Georgia`, or another readable serif. Use for claim explanations, article excerpts, captions, and source summaries.
- **Utility text:** `IBM Plex Mono`, `ui-monospace`, or another mono face. Use for dates, URLs, confidence values, labels, and provenance.

### Type scale

| Role | Desktop | Mobile | Treatment |
| --- | --- | --- | --- |
| Masthead | `clamp(2.5rem, 7vw, 6.5rem)` | `clamp(2.5rem, 15vw, 4rem)` | Tight, display serif, minimal tracking |
| Lead headline | `clamp(2.25rem, 6vw, 5.5rem)` | `clamp(2rem, 12vw, 3.5rem)` | Condensed, uppercase, line-height .86–.95 |
| Section title | `1.5–2.25rem` | `1.35–1.8rem` | Condensed bold, uppercase |
| Claim text | `1.2–1.45rem` | `1.1–1.25rem` | Reading serif, line-height 1.35 |
| Body | `1rem` | `.975rem` | Reading serif, line-height 1.55 |
| Utility | `.75–.8rem` | `.75–.8rem` | Mono, uppercase, tracked; never below 12px |

Use uppercase display text sparingly. Never set long explanatory paragraphs in all caps.

### Font-loading plan

Self-host the selected display, condensed, reading, and utility fonts as WOFF2 files under the frontend asset directory. Load only the weights used by the interface.

1. Declare each face with `font-display: swap` and a metric-compatible fallback stack.
2. Preload only the display face used by the first viewport. Do not preload every family.
3. Keep the fallback layout stable by matching `size-adjust`, `ascent-override`, `descent-override`, and `line-gap-override` values to the shipped font.
4. Use the fallback stack if a font fails to load. The interface must remain readable and functional without network access.
5. Test the first paint with a slow connection and with fonts disabled. No content may depend on a font finishing its load.
6. Review font licenses before committing font files. Record the selected family, weights, license, and source in the frontend asset documentation.

## 6. Layout and composition

### Page object

The main experience is a framed “edition” with a maximum width of 84rem, an outer paper margin, and a visible inner border. On wide screens the frame should read like a single printed page, not a dashboard floating in whitespace.

```text
┌─────────────────────────────────────────────────────────────┐
│ edition / date / status                                      │
│ OPENNEWS AUDITOR                         field notes         │
│ ──────────────────────────────────────────────────────────── │
│ lead headline + URL search                                  │
│ ┌───────────────┬──────────────────────────────┬───────────┐ │
│ │ desk note     │ audit score / verdict        │ issue box │ │
│ ├───────────────┼──────────────────────────────┼───────────┤ │
│ │ claim report  │ evidence timeline / claims   │ source    │ │
│ │               │                              │ notes     │ │
│ └───────────────┴──────────────────────────────┴───────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Grid rules

- Desktop: 12 columns, 1rem–1.5rem gutters, 1px ink rules.
- Tablet: 6 columns; preserve the framed object and reduce panel count.
- Mobile: one column, with intentional section breaks. The outer frame remains but becomes quieter.
- Use asymmetric spans: the score and claim report are primary; decorative or explanatory notes are secondary.
- Align panel text to a shared baseline wherever possible.
- Use a consistent editorial spacing unit of `0.5rem`; major section gaps are 2–4 units.
- Avoid excessive corner radius. Default radius is `0–2px`; use `4px` only for controls that need a clear hit area.

### Reading order

1. What edition am I reading?
2. What article is being audited?
3. What is the overall trust score and plain-language verdict?
4. Which claims drove the verdict?
5. What evidence supports or contradicts each claim?
6. What should I do next?

The DOM order must follow this sequence even when desktop grid placement becomes more editorial.

## 7. Components

### Masthead

The masthead combines the product name, edition marker, current date, and a compact status line. Add a small symbolic mark only if it improves recognition; avoid a generic shield/checkmark logo.

### Audit search strip

Treat the URL field as a newspaper assignment line: label above, full-width input, strong submit button, and a short helper line. The submit action is the only filled control in the initial view.

- Input: paper-100 or paper-200 fill, ink border, visible caret, no pill shape.
- Button: ink-900 fill with paper text; on hover invert to paper with ink border.
- Loading: replace button label with “Filing…” and show a subtle moving rule, not a spinner ornament.
- Error: state the recovery action next to the field in plain language.

### Score placard

The score is a framed, high-contrast editorial placard. Show the number, denominator, verdict, and one-sentence explanation. The number should be the largest numeric element on the page.

- Supported: olive stamp or rule.
- Mixed / partial: yellow rule with ink text.
- Contradicted: oxblood stamp or left rule.
- Unverified: muted ink rule; do not imply failure.

Do not use a circular gauge. A newspaper score is better represented as a large number with a horizontal confidence rule and visible method note.

### Headline analysis

Present the scraped headline as a quoted or inset lead. Follow it with three compact checks—factuality, sensationalism, and clarity—using plain labels and short explanations. Keep the checks as a row on desktop and a stack on mobile.

### Claim report

Claims are numbered like a report: `01 / CLAIM`, `02 / CLAIM`. Each claim has:

- the exact claim text;
- verdict stamp;
- confidence and evidence count in mono metadata;
- a short explanation;
- expandable source notes.

Separate claims with rules, not independent floating cards. The active claim may receive a paper-200 inset or oxblood/olive edge rule.

### Source note

Sources resemble clipped newsroom notes. Show source name, publication date, relation to the claim, and an explicit “Open source” link. Keep URLs readable but truncated visually with the full URL available to assistive technology and copy actions.

### Article excerpt

Use a dark image-like panel only for the article excerpt or an optional source preview. The excerpt itself remains paper and readable. Add line numbers or paragraph anchors only when they help connect text to a claim.

### Illustration / thumbnail

Use monochrome halftone or duotone editorial illustrations for empty states, hero areas, and optional source imagery. Illustrations should depict observation, archives, presses, documents, or city/newsroom motifs. Do not use Batman, the cat, or recognizable protected reference imagery as product assets.

### Error states

Errors use the same framed editorial language as successful results, but they must state the recovery action clearly.

- **Empty URL:** keep the search strip visible, focus the URL field, and show “Enter a complete article URL, then try again.” beside the field.
- **Request failure:** show an oxblood left rule, the heading “We could not complete the audit,” the returned error in plain text, and a **Try again** button.
- **Invalid article response:** explain that the page could not be read or did not contain enough article content. Keep the entered URL so the user can correct it.
- **Temporary service failure:** identify the service problem without exposing a stack trace. Preserve the retry action.
- **Partial result:** show the available score, claims, and sources. Mark missing sections as “Not available” instead of replacing the entire report with an error.

Errors must remain visible to screen readers with `role="alert"` or `aria-live="polite"`, as appropriate. The retry control must work with keyboard input.

### Empty states

Empty states explain why there is no content and what the user can do next. They do not look like failed audits.

- **Before the first audit:** show a small halftone newsroom illustration, the line “Ready for an article,” and one sentence explaining that the tool extracts claims and checks external evidence.
- **No extracted claims:** keep the completed audit summary visible, then show “No factual claims were extracted” with a note that the page may contain opinion, navigation-only content, or insufficient text.
- **No sources:** keep the claim and verdict visible. Show “No specific sources were returned for this claim.” Do not invent citations.
- **No score:** show the verification status and explain that there was not enough external evidence for an overall score.

Empty illustrations are decorative and use `aria-hidden="true"`. The text remains complete without the image.

## 8. Preserve the current product functions

The prototype changes presentation, not behavior. Keep all current functions and data paths in the redesign:

- accept an article URL in `#article-url`;
- submit from `#search-button` or by pressing Enter;
- call `POST /audit` with `{ "url": "..." }`;
- show loading feedback while the audit runs;
- display the trust score or the verification-status fallback;
- display the overall explanation;
- display the extracted headline;
- display bias, misleading, and sensationalism checks;
- display extracted claims and claim numbering;
- display claim type, entities, source attribution, verification-required status, and evidence count;
- display supported and unsupported detail lists;
- display claim verdicts, including supported, partially supported, unsupported, contradicted, and unverified;
- display supporting evidence sources and open-source links when returned;
- show the no-claims, no-sources, and no-score states;
- show backend errors, network errors, invalid input, and retry controls;
- retain keyboard focus behavior, responsive layouts, reduced-motion behavior, and safe HTML escaping.

Do not remove or rename the existing API fields during the visual prototype. If the markup changes, keep the existing data normalization fallbacks for `llm_score`, `trust_score`, `score`, `trustScore`, `extracted_claims`, `claims`, `headline_analysis`, and `headlineAnalysis`.

## 9. Decoration and material treatment

### Paper texture

Use a subtle CSS noise layer or a small local texture asset on the page background. It should be nearly invisible at normal zoom and disabled when the user requests reduced transparency or when it affects text rendering.

### Print effects

- 1px rules with occasional double rules for masthead and score boundaries.
- Halftone dot patterns inside image masks, never behind body copy.
- Small registration offsets only in decorative pseudo-elements, at 1px maximum.
- Torn or rough edges are optional and must not alter layout hitboxes.
- Shadows are short and dry: `0 2px 0 rgba(23,21,18,.18)`, never a soft floating-card glow.

### Symbols

Prefer a small custom icon set based on press marks, arrows, stars, lines, and quotation marks. Icons must have text labels when they communicate state. Avoid emoji as UI decoration.

## 10. Motion

Motion should feel like paper being filed or ink settling, not a software dashboard animating every component.

- Page load: masthead and lead line reveal with a 180–260ms upward offset.
- Audit submit: input locks, button label changes to “Filing…”, and a 1px rule sweeps once from left to right.
- Results: score placard appears first; claim sections follow in a 40–70ms stagger, capped at 280ms total.
- Expand source notes: use a 160ms height/opacity transition with no bounce.
- Hover: change border, underline, or ink tone; avoid scale transforms.
- Focus: use a 2px ring with a 3px offset. Use `focus-ink` on light surfaces and `focus-paper` on dark or image panels.
- `prefers-reduced-motion: reduce`: remove stagger, sweeps, and transitions while retaining state changes.

## 11. Responsive behavior

- At widths below 42rem, reorder to masthead → search → score → headline → claims → sources → excerpt.
- Keep the score number and verdict together; never split them across horizontal scrolling.
- Convert multi-column checks and source notes to a vertical sequence with visible rules.
- Preserve minimum 44px control heights and comfortable tap targets.
- Keep the frame’s inner padding at least 1rem on mobile.
- Do not hide explanatory evidence to make the mobile version look cleaner; collapse it behind explicit disclosure instead.

## 12. Accessibility and content rules

- Use semantic headings in the same order as the reading sequence.
- Status colors always include text labels and, where useful, a shape or rule difference.
- All source links have descriptive names; avoid “click here.”
- Maintain visible keyboard focus on paper and dark panels.
- Do not use texture, typeface, or animation as the sole way to communicate credibility.
- Preserve selectable text. Illustration layers and grain must use `pointer-events: none`.
- Keep body measure between 45–75 characters where possible.
- Use a plain-language explanation beside every score or verdict.

## 13. Implementation tokens

```css
:root {
  --paper-100: #f1e7d1;
  --paper-200: #d9c7a5;
  --paper-300: #b79d73;
  --ink-900: #171512;
  --ink-700: #39332a;
  --ink-500: #5e5141;
  --night-900: #111313;
  --night-800: #1b1b19;
  --oxblood-700: #702f2b;
  --oxblood-500: #9b4a3f;
  --olive-700: #4f5a3d;
  --yellow-300: #c9a44c;
  --focus-ink: #6b4d0e;
  --focus-paper: #f1e7d1;

  --edition-max: 84rem;
  --edition-gutter: clamp(1rem, 3vw, 3rem);
  --rule: 1px solid var(--ink-900);
  --hairline: 1px solid color-mix(in srgb, var(--ink-700) 55%, transparent);
  --display-leading: 0.9;
  --reading-leading: 1.55;
  --editorial-unit: 0.5rem;
  --utility-min-size: 0.75rem;
}
```

## 14. Prototype acceptance checks

Before production review, test the prototype against the current UI with the same successful response, no-claims response, no-sources response, no-score response, invalid URL, backend error, network failure, and retry flow.

- All current product functions listed in Section 8 still work.
- `ink-500` passes contrast checks on every intended light surface.
- `focus-ink` passes contrast checks on light surfaces, and `focus-paper` passes contrast checks on dark and image panels.
- Utility text never renders below `0.75rem` or `12px`, with a line-height of at least `1.2`.
- The page remains usable before, during, and after font loading.
- Error and empty states provide a clear next action.
- The score, verdict, claim text, explanation, and source links remain easier to scan than the decoration.
- Keyboard, screen-reader, mobile, reduced-motion, slow-network, and font-disabled checks pass.

## 15. Quality bar

Before shipping a screen in this direction, verify:

- It can be understood in five seconds without reading the decorative copy.
- The verdict is visible before the user reaches the evidence details.
- The page still works as plain, high-contrast text with textures disabled.
- Desktop composition feels like one edition, not unrelated cards.
- Mobile composition feels like a readable report, not a compressed poster.
- Every accent, image, and animation supports the audit workflow.

