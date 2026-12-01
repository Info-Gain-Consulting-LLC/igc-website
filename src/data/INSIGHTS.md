# Insights content

`insights.js` is the static content adapter. The server pages await its accessors,
so a CMS implementation can return the same shapes without changing the pages.
`getInsightPreviews()` excludes body blocks from the index's client-side payload.

Each entry includes a unique slug, title, category (`Insight` or `Company News`),
summary, spelled-out `publishedAt`, ISO `publishedAtISO`, estimated reading time,
author, optional cover, source URL, optional solution slug, and body blocks.
The media shape is `{ src, alt, caption?, width?, height?, layout? }`.
Use a non-empty asset `src` and descriptive `alt`. Captions are optional plain
text. Prefer repository assets; approved remote CMS hosts must be configured
explicitly in Next.js image `remotePatterns` before using remote URLs.
Numeric width/height preserve the original ratio. Without both, a 16:9 frame is
reserved before loading. Cover cards omit captions; article heroes can show them.
Author roles can be null when the source does not establish a role.
Heading IDs must be unique and stable so existing deep links keep working.

Supported body blocks:

- `heading`: `id`, `level` (2 or 3), `text`, optional short `navigationLabel`.
- `paragraphs`: an array of plain-text `paragraphs`.
- `bullets`: an array of plain-text `items`.
- `quote`: `text` and an optional verified `citation`.
- `image`: an `image` object, positioned independently between text blocks.

Any existing body block may also have an optional `image` object, rendered after
its text. Null or omitted images render nothing. `layout` accepts `column`
(default, including null) or `wide`. Wide images extend modestly to the right on
large screens and remain inside the content area; smaller screens use column width.
No animations are applied to media. Maintain verified alt text/captions when
adding media; never fill missing images with stock placeholders.

Content renders as text, without injecting HTML. No cover container is rendered
for a null cover. The lead entry is the newest article in the selected category;
additional entries appear below it. Empty categories have an explicit empty state.

## Seed provenance

Source: https://www.linkedin.com/pulse/regional-development-africa-tech-info-gain-consulting-africa-1grhf/

The public article was retrieved in full on 26 November 2026 (Nairobi date).
Its title is “Regional Development and Africa-Tech.”, published October 28,
2026, by Info Gain Consulting Africa. The source supplies a corporate byline,
not a named individual or a person's job title, so `author.role` is null.
The cover artwork was subsequently supplied by the user as a LinkedIn CDN link
and saved unchanged at `/Images/insights/regional-development-africa-tech.png`
(1114 × 627). Its expiring CDN URL is not used at runtime. Its caption is null;
no inline images or captions have been added to the seed body.
No pasted body copy is outstanding.

The body preserves the retrieved wording, including its quoted passages.
One source bullet combines interoperability and ICT governance; it has been split
into two bullets using the original text, matching the source's six-foundations
heading. The summary and related-solution tag are editorial navigation context.
Reading time is estimated from the source text at 200 words per minute.

When adding an entry, verify dates, bylines, quotes, and claims against its source.
Rebuild the site to generate the article route and update next-sitemap output.
