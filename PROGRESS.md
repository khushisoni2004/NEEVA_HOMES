# NEEVA HOMES — Build Plan and Phase Status

## Repository findings

- The workspace started empty: there were no existing NEEVA HOMES specs, application files, or Git history to preserve.
- Product requirements in the project brief are the source of truth.

## Folder structure

```text
app/
  api/                 Route handlers for products, categories, search, materials
  catalogue/           Category listing
  products/[slug]/     Product details
  page.tsx              Editorial home page
components/              Shared navigation, cards, forms, footer
features/
  catalogue/             Filters, comparison, wishlist, quick view
  viewer/                On-demand product 3D viewer and asset pipeline docs
  ar/                    Phase 3
  planner/               Phase 4
  ai-studio/             Phase 5
  consultant/             Phase 5
  admin/                  Phase 6
  analytics/              Phase 6
lib/
  data/                   Typed adapters and seeded DEMO data
  schemas/                Shared Zod contracts
  design-tokens.ts        Configurable visual tokens
```

## Phase checklist

- [ ] Phase 1 — Premium foundation: home, configurable catalogue, armchairs, product details, API-backed data, enquiry paths, accessibility and responsive layouts.
- [ ] Phase 2 — 3D viewer proof of concept: on-demand viewer entry point, asset validation/attachment workflow, and an honest setup state when a verified model is absent.
- [ ] Phase 3 — AR and material customization (wait for explicit “continue to Phase 3”).
- [ ] Phase 4 — Interactive room planner (wait for explicit “continue to Phase 4”).
- [ ] Phase 5 — AI Design Studio and grounded consultant (wait for explicit “continue to Phase 5”; requires provider credentials and private photo storage).
- [ ] Phase 6 — Database, admin, CRM and analytics (wait for explicit “continue to Phase 6”).
- [ ] Phase 7 — Production assets, hardening, audits and deployment (wait for explicit “continue to Phase 7”).

## Phase 1 + Phase 2 proof-of-concept status

**Foundation and proof of concept implemented.** The app now has JSON-backed Route Handlers, shared Zod schemas, typo-tolerant API search with filters, an editorial homepage, armchair and fabric-sofa catalogues, product detail pages, local wishlist/compare selection, a two-tier multi-column menu, and a structured service footer. The homepage has an on-demand Khronos CC0 Sheen Chair preview; browser drag rotation was verified. NEEVA products without verified model files still show a setup-required preview state. Dependencies are pinned, including patched Next.js 15.5.29 and React 19.2.4. Final `npm run typecheck`, `npm run lint`, and `npm run build` pass.

**Not complete for launch:** approved NEEVA photography and product catalogue, real business contact destinations, a persistent catalogue admin, true comparison view, consultation CRM/backend, and verified GLB assets. The 3D preview has no model data yet. No AI, AR or planner phase has been started.

**Workflow limits:** the workspace was not a Git repository and `.git` is read-only, so no commit could be created. The available browser surface did not expose viewport overrides, so exact 375/768/1440 browser screenshots and console inspection remain unverified. Responsive CSS breakpoints are implemented, but those viewport checks should be done when a resizable browser/test runner is available.

**Reference assets:** used the linked category page for structural inspiration only. Catalogue photography is demo Unsplash imagery and product records are seeded demo API data. Pinterest is not integrated; no official Pinterest API credentials or approved asset feed were provided.

**Latest visual refinement:** updated the header and editorial mega menu, warm category hero, pill subcategory navigation, left-hand expandable filter rail, and responsive four-column product grid to follow the supplied NEEVA direction. Fixed the shared typography tokens so Cormorant Garamond and DM Sans render across headings and body copy. Catalogue search now preserves the current category scope; fabric sofas displays sofa-only results. Replaced a mismatched demo exterior photo with a distinct living-room image. Added subtle reveal/hover motion with reduced-motion support. Latest production build, typecheck and lint pass.

**Current update:** integrated five still-photo assets from public @neevahomes image posts (four linked in the homepage gallery and one used for the fabric-sofa category cover); no Reels/video assets are included. Instagram gates individual post pages behind sign-in, but the public profile image thumbnails were accessible. Expanded the API-backed category list and navigation across living, bedroom, dining, office, storage, kids, outdoor, kitchens, lighting, decor, custom furniture, interior design and commercial. Categories without approved product records show a setup state. Sofa demo subcategories now filter via URL state. Product pages call out when their verified GLB/GLTF is missing; no model is falsely assigned to a product. Product-specific 3D previews require NEEVA model assets.

**Homepage and catalogue update (4 Dec 2026):** replaced the single-image hero with an accessible four-still carousel using local @neevahomes photos; it rotates every 6.5 seconds, pauses on hover/focus, exposes direct slide buttons and respects reduced-motion. Homepage collection links now show the complete visible category index. Added five clearly marked DEMO concepts to supported furniture subcategories in living, sofas, bedroom, dining, office, storage, kids, outdoor, kitchen, lighting and decor. Generated records omit unverified dimensions and model links. Removed an orphan duplicate category page and added `.gitignore` for build outputs and secrets.

**Final polish:** hero slides now use distinct, wide Unsplash room imagery; @neevahomes image stills and their individual post links stay in the separate inspiration gallery. Category tiles use distinct cover images. Featured home cards now span seating, dining, bedroom and office. Category result queries now match both the selected category and subcategory; removed the older overlapping sample entries. The 67 populated browse options show three DEMO pieces apiece (201 total), keeping the catalogue varied and easier to browse. Confirmed categories are labeled as demo catalogue until approved product assets replace the samples.

**Latest verification:** `npm run lint`, `npm run typecheck`, and `npm run build` pass. Browser confirmed the four-slide hero, all 14 visible category links, and the corrected Living listing at 45 pieces (15 subcategories × 3 DEMO products); product cards have no prices. Per-product GLB assets remain unavailable; sample-model viewing is explicitly labeled and product-specific 3D remains setup-required.

## Decisions (simple Hinglish)

- Abhi repository khaali tha; isliye existing specs ya code preserve karne ke liye kuch nahi mila.
- Demo catalogue ko API se serve karenge, taaki baad mein Supabase ya REST adapter bina components rewrite kiye switch ho sake.
- Real GLB aur AI credentials available nahi hain; un features ko clearly “Setup required” dikhayenge, fake output nahi.
- Contact details abhi configured nahi hain, isliye WhatsApp, email aur phone links ko fake values se nahi bharenge.
