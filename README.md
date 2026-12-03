# NEEVA HOMES

Premium furniture catalogue and design lead-generation foundation. This is not a shop: there are no prices, cart, checkout or payment flows.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Use Node.js 20.9+.

## Configuration

| Variable | Purpose |
| --- | --- |
| `DATA_SOURCE` | `json` (default), `rest`, or `supabase` (adapter setup is still required) |
| `REST_API_BASE_URL` | Base URL for a compatible catalogue REST service |
| `REST_API_TOKEN` | Optional server-side bearer token for that service |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Business WhatsApp number, digits with country code |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Business enquiry address |
| `NEXT_PUBLIC_CONTACT_PHONE` | Business phone number |

Missing contact details are shown as setup-required states. The REST adapter expects `/products`, `/categories`, and `/materials` responses matching the shared schemas. All server responses are validated with Zod. AI credentials and private photo storage are not configured; the AI Studio is informational only.

## Current scope

- Phase 1: editorial home, API-backed configurable furniture taxonomy (living, bedroom, dining, work, storage, kids, outdoor, kitchens, lighting, decor, custom, interior design and commercial), 201 clearly labeled DEMO catalogue concepts across 67 common furniture subcategories (three considered options per subcategory), search/filter, product detail, local wishlist and compare selection, enquiry setup disclosures, reduced-motion support. Categories without demo entries show an explicit collection setup state.
- Homepage: a four-image wide editorial carousel from Unsplash is separate from the Instagram gallery. Selected still photographs from public @neevahomes posts are saved locally and link to their individual source posts. Instagram Reels and video posts are excluded.
- Phase 2 proof of concept: the viewer loads GLB/GLTF on demand. Product pages clearly say “3D model setup required” when no verified model is attached. The homepage offers an on-demand Khronos Sheen Chair sample preview (CC0 1.0), labelled “Sample model · not a NEEVA product”; drag rotation works. No product-specific NEEVA models have been supplied yet, so the demo catalogue does not claim every product has a 3D view. `@google/model-viewer` loads only after the user opens a model preview.
- Catalogue records and imagery are demonstration content. Replace them with approved NEEVA product data and licensed brand photography before launch. No dimensions are invented; sample material and care attributes are identified as demo.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Asset pipeline for approved 3D models

Upload product photos → create a model with an approved image-to-3D provider → export textured GLB → verify scale and dimensions against the real product → optimize the file → upload it to approved storage → attach the model URL to the product → publish only after admin approval. Never use a sample model as NEEVA furniture. No external asset-generation endpoint is assumed.

## Phases

See [PROGRESS.md](./PROGRESS.md). Phase 3+ are intentionally not started pending the requested “continue to Phase N” instruction.
