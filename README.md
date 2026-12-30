# Joaquin Rodriguez portfolio

A bilingual (Spanish / English) portfolio built with Next.js 16, React, TypeScript, Tailwind CSS, and v0-cms. Spanish is the default language. The language choice is saved in the visitor’s browser and restored on return.

## Run locally

Requirements: Node.js 20.9 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Production build

```bash
pnpm build
pnpm start
```

## Edit content and configuration

- `lib/config.ts` — contact email, WhatsApp number, LinkedIn profile, profile image path, and the LAS 4-R, C&C Pastelería, and NEXUS project URLs. Replace the `YOUR_…_HERE` values with real details before launch. The C&C Pastelería URL enables the official-website CTA in the welcome modal; the NEXUS URL opens the Nexus page in a new tab. The floating WhatsApp bubble uses `whatsappNumber`; until it is configured, the bubble scrolls to the contact section. Unconfigured footer links stay inactive rather than sending visitors to invented destinations.
- `lib/translations.ts` — shared Spanish and English interface copy, labels, accessibility text, validation messages, and SEO metadata.
- `.v0-cms/projects/*.md` — bilingual project names, categories, descriptions and image alt text. Project images and their display order are content-managed here.
- `.v0-cms/caseStudies/*.md` — bilingual case-study copy and editable image fields for both LAS 4-R and C&C Pastelería. Upload real logo files and desktop/tablet/mobile website captures here when ready.
- `public/work/` — project preview artwork, the supplied LAS 4-R assets, and clearly labeled conceptual bakery visuals.

To edit project entries in the CMS dashboard, run:

```bash
pnpm exec v0-cms start --port 3030
```

Open `http://localhost:3030`. The project’s CMS content is stored as editable Markdown files in `.v0-cms/`.

## Source structure

```text
app/
  globals.css                 Design tokens and responsive styles
  layout.tsx                  Root layout, fonts, metadata and security headers
  page.tsx                    Server-rendered CMS project data
components/
  language-provider.tsx       Language state, persistence and metadata updates
  portfolio-sections.tsx      Portfolio sections and in-page case study switching
  pastry-case-study.tsx       C&C Pastelería case study and responsive screenshot panels
  whatsapp-bubble.tsx         Floating WhatsApp link with bilingual labels
  pastry-website-modal.tsx    Accessible C&C official-website welcome modal
  image-lightbox.tsx          Accessible click-to-enlarge mockup viewer
lib/
  cms.ts                      Typed CMS instance
  config.ts                   Editable personal and external-link placeholders
  translations.ts             Centralized Spanish and English copy
.v0-cms/projects/             Bilingual, editable project entries
.v0-cms/caseStudies/          Bilingual case-study narratives and asset fields
public/work/                  Project preview artwork
v0-cms.config.ts              CMS collection and field definitions
```
