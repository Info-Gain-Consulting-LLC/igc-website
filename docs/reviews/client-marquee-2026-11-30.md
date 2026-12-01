# Landing-page client marquee

## Asset audit

The roster contains 21 unique organizations/products. WSTF appears once; the second track is a visual loop copy hidden from assistive technology. Paths below are relative to `public/` and were checked against the actual files and artwork.

| Organization / product | Local asset |
| --- | --- |
| Independent Policing Oversight Authority (IPOA) | `Images/clients/ipoa_logo.png` |
| Ministry of Labour | `Images/clients/mol_logo.png` |
| AUDA-NEPAD | `Images/clients/auda_logo.png` |
| Kenya Climate Ventures | `Images/clients/kcv_logo.png` |
| Water Sector Trust Fund | `Images/clients/wstf_logo.png` |
| Africa Enterprise Challenge Fund | `Images/clients/AECF_logo.svg` |
| C N Karanja & Associates Advocates | `Images/clients/cnk_logo.png` |
| Musyimi & Company Advocates | Missing: typographic fallback |
| ADRA Advocates LLP | `Images/clients/ADRA_logo.png` |
| OTWAL & Partners LLP | `Images/clients/otwal_logo.png` |
| CargoForward360 | No standalone mark found: typographic fallback labelled as a clearing & forwarding platform |
| Quick Movers | `Images/clients/Quck-Movers_Logo.png` (actual spelling) |
| Cornerstone Ltd | `Images/clients/cornerstone_logo.webp` |
| Connection Logistic | `Images/clients/connexion_logo.webp` (artwork spells Connexions Logistics; supplied roster name retained) |
| Ellison Logistics Solutions | `Images/clients/ellison_logo.webp` |
| Niez Logistic | `Images/clients/niez_logo.webp` |
| Tellam International Ltd | `Images/clients/tellam_logo.webp` |
| MOWASSCO | `Images/mowassco.png` |
| Kenya Trade Network Agency | `Images/clients/kentrade_logo.png` |
| United States Department of State | `Images/clients/dos.webp` (second item, after IPOA) |
| TradeMark Africa | `Images/clients/TMA_logo.webp` |

`Images/clients/gok_logo.svg` exists and is a generic Government of Kenya crest. Legacy `src/app/data/clients.js` uses it for Ministry of Labour; this marquee uses the dedicated `mol_logo.png` instead. The crest remains untouched and is not presented as an additional organization.

The legacy data file also references `Images/clients/qm_logo.png`, which is absent/deleted in the existing working tree. Neither `qm_logo.png` nor the requested spelling `Quick-Movers_Logo.png` exists locally; the marquee points to the existing `Quck-Movers_Logo.png`. Legacy solution data was not changed as part of this landing-page work.

ADRA has white lettering on transparency, so the original mark receives an IGC ink-blue backing for contrast. No artwork was recolored or replaced. No logo assets, packages, or client claims were added.

## Implementation

- `src/app/data/clientOrganizations.js`: audited, deduplicated roster and nullable asset paths.
- `src/app/components/ClientMarquee.js`: reserved slots, image decoding/cached-image checks, error-to-text fallback, accessible track duplication, keyboard-focusable logo controls and persistent pause toggle.
- `src/app/components/client-marquee.css`: reserved company-name reveal line, responsive slots and static wrapped reduced-motion layout.
- `src/app/page.js`: replaces the previous four-logo section with the marquee.
- `src/app/home.css`: removes obsolete logo-section rules to avoid stylesheet-order conflicts.

## Browser verification

Playwright MCP checked `/` at 390px, 768px and 1440px:

- Animation advances; hover, focus-within and manual pause each stop it.
- All 19 available logos load, with two intentional text fallbacks.
- Reduced motion disables the animation, hides the duplicate group and displays the full roster in a static grid.
- No horizontal page overflow at any tested width.
- Delayed image request: ghost visible; loaded image retains the same 164×100px mobile slot.
- Cached reload: loaded state resolves correctly.
- Aborted image request: organization name replaces the failed image, retaining the same slot dimensions.
- Seam check: the two groups have equal widths; the enhanced pointer checks below verify exact wrapped offsets across group boundaries.

The heading and supporting sentence remain unchanged, and the hero, other page sections, Montserrat and brand colors are preserved.


## Interaction refinement

The original section-wide `:hover` and `:focus-within` animation rules kept the track paused when Resume retained pointer/keyboard focus. Those CSS animation rules have been removed. A single animation-frame position now serves autoplay (24px/second), keyboard seeking and pointer scrubbing. Only the logo viewport pauses on hover/keyboard inspection; the separate toggle has no implicit pause effect.

- Company names reveal on hover, keyboard focus or tap in a reserved 72px line below the clipped track. All 21 names fit at 390px, 768px and 1440px without clipping or layout shift. Escape dismisses the label. Each first-track logo is keyboard focusable; the duplicate track remains hidden and has no tab stops.
- Keyboard inspection brings the selected logo into view and retains its visible focus outline.
- Resume and pointer release retain the exact current transform (confirmed within the same browser event, before the next animation frame).
- Pointer dragging normalizes its position modulo one complete group width. Mouse drags of +5000px and -5000px matched the expected wrapped positions exactly. Explicit manual pause remains active after dragging.
- Touch emulation confirmed tap labels, horizontal dragging and automatic continuation, while vertical swipes still scroll the page normally. Native image dragging and text selection are disabled in the logo viewport.
- Reduced motion stops animation-frame scheduling and keeps the static grid, with its duplicate hidden.
- DOS now uses the supplied `Images/clients/dos.webp`, immediately after IPOA. The old SVG is preserved on disk.
