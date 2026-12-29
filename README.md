# Café Canvas Grove (concept demo)

Next.js 15, React 19, TypeScript, Tailwind CSS v4. No backend or API keys.

## Run locally
Needs Node.js 20 or newer.

    npm install
    npm run dev

Open http://localhost:3000

## Customise (everything is in `src/data/cafe.ts`)
- **WhatsApp number:** set `whatsapp` to `91` + the owner's 10-digit number, digits only.
- **Menu:** edit `menu`. Each item needs `name`, `desc`, `price`, `veg`, `category`; `tag` is optional.
- **Categories:** add new ones to the `categories` list.
- **Hours, slots, seating, guests:** edit the matching fields.

## Deploy to Vercel

    npm i -g vercel
    vercel login
    vercel --prod

Accept the detected Next.js settings. The page is set to `noindex`; remove `robots` in
`src/app/layout.tsx` only if the café adopts it as its real site.

Vercel's free Hobby plan is for non-commercial use.
