# NEEVA HOMES

A quiet-luxury furniture catalogue and design enquiry experience. NEEVA HOMES is a showroom and lead-generation site: it has no prices, cart, checkout, or payment flow.

## Run locally

**Requirements:** Node.js 20.9 or newer and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available commands

```bash
npm run dev        # Start the local development server
npm run lint       # Check ESLint rules
npm run typecheck  # Check TypeScript types
npm run build      # Create the production build
npm run start      # Serve the production build locally
```

## What is included

- Editorial homepage with an automatic four-image room carousel, collection navigation, and a separate gallery of still images linking to their original NEEVA HOMES Instagram posts. Instagram videos and Reels are excluded.
- Searchable and filterable furniture catalogue with 67 browse options and 201 clearly marked demo concepts (three per option), plus product pages, local wishlist, and compare controls.
- No prices, cart, checkout, or payment UI. Product details avoid unverified dimensions and availability claims.
- On-demand 3D preview proof of concept using a licensed Khronos sample model, clearly labelled as a sample and not a NEEVA product. Product-specific 3D previews require approved GLB/USDZ assets.
- Responsive layout, keyboard focus styles, and reduced-motion support.

All catalogue entries and editorial room imagery are demonstration content. Replace them with approved NEEVA product information and licensed brand photography before launch. The Instagram stills are separately stored in `public/images/instagram/` and link to their source posts.

## Data and environment

Copy `.env.example` to `.env.local` for local overrides. No secrets are required for the default JSON catalogue.

| Variable | Purpose | Default / current state |
| --- | --- | --- |
| `DATA_SOURCE` | Select catalogue adapter: `json`, `rest`, or `supabase` | `json` |
| `REST_API_BASE_URL` | Base URL for a compatible REST catalogue | Not configured |
| `REST_API_TOKEN` | Optional server-side bearer token for the REST catalogue | Not configured |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Business WhatsApp number, digits with country code | Not configured; enquiry CTA shows setup-required state |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Business enquiry email | Not configured; enquiry CTA shows setup-required state |
| `NEXT_PUBLIC_CONTACT_PHONE` | Business phone number | Not configured |

The JSON adapter serves seeded demo data through the app's `/api/products`, `/api/products/[slug]`, `/api/categories`, `/api/materials`, and `/api/search` routes. API responses are validated with shared Zod schemas. The REST adapter expects compatible `/products`, `/categories`, and `/materials` endpoints. The Supabase adapter is a future integration and currently reports that setup is required; it is not ready for production use.

AI room analysis, secure photo storage, newsletter delivery, and real enquiry/contact destinations need service credentials and configuration. The site states when these are not configured; it does not simulate a successful submission or AI result.

## Deploy to Vercel

1. Import `khushisoni2004/NEEVA_HOMES` from GitHub into Vercel.
2. Keep the project root at the repository root and use the detected Next.js framework settings.
3. Add only the environment variables for services you have actually configured. The JSON catalogue can deploy without additional variables.
4. Deploy the `main` branch, then check the homepage, a catalogue page, and `/api/products` on the deployment URL.

The project is not considered fully configured for launch until approved product assets, business contact details, and any required service credentials have been added.

## 3D asset workflow

For approved product models: gather product photos → create a textured model with an approved provider → export GLB → verify real scale and dimensions → optimize → upload to approved storage → attach the model to its product → publish after approval. No external generation endpoint is assumed or called. Until product models are supplied, product pages show a setup-required state.

## Current phase

Phase 1 foundation and a Phase 2 viewer proof of concept are in this repository. Later phases (AR, room planner, AI studio, database/admin, and production asset replacement) have not been started. See [PROGRESS.md](./PROGRESS.md) for the checklist and current status.
