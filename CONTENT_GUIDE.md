# Shaadigraphs Content Management Guide

All portfolio films, wedding photography, couple stories, destinations, services, team roles, FAQs, and testimonials are managed cleanly in a single typed file:

- `src/data/shaadigraphs.ts`

## 1. Adding a New Wedding Film
1. Add your film thumbnail (recommended 16:9 or 16:10 JPEG/WebP) to `public/images/films/<youtube-id>.jpg`.
2. Append a new entry to the `FILMS` array in `src/data/shaadigraphs.ts` with:
   - `slug`: URL-friendly identifier (creates `/films/<slug>`)
   - `youtubeId`: YouTube video ID
   - `title`, `couple`, `location`, `category`, `tags`, `thumbnail`, `synopsis`, and optional `storySlug`.

## 2. Adding New Photographs
1. Place the optimized image inside `public/images/drive/` or `public/images/portfolio/`.
2. Append a new entry to `PHOTOS` in `src/data/shaadigraphs.ts` with `orientation` (`"portrait"` or `"landscape"`) and `objectPosition` (e.g., `"50% 25%"` so faces are never cropped).
3. You can also publish photos directly to the configured Google Drive category folders (`SITE_CONFIG.driveFolders`), which automatically appear in `/photography` under **Studio Archive Vaults**.

## 3. Adding a New Wedding Story
Append an entry to `STORIES` in `src/data/shaadigraphs.ts`. Next.js automatically generates `/stories/<slug>`, updates `sitemap.xml`, and adds Open Graph metadata.

## 4. Adding Verified Couple Testimonials
Append verified reviews to `TESTIMONIALS` in `src/data/shaadigraphs.ts`. Leave the array empty to hide the section automatically.

## 5. Email & Database Setup for Enquiries
Copy `.env.example` to `.env.local` (or configure in Vercel/hosting environment variables):
- `RESEND_API_KEY` + `STUDIO_NOTIFICATION_EMAIL` for instant enquiry & confirmation emails.
- `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` for storing enquiries in an `enquiries` table.
