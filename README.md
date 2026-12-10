# Anandmela 2027 — Official Website

Next.js (App Router) + PostgreSQL (Drizzle ORM) + Tailwind CSS v4. The site is built for the Social Service Forum (SSF), Ahmedabad University, and is designed to be reused for future editions by editing content, not components.

## Where to update each year

| What | File |
| --- | --- |
| Event year, title, date, venue, timings, theme, tagline, coordinators, contacts, social links, registration / donation / UPI links, mascot and logo paths, GA4 ID, navigation | `src/config/siteConfig.ts` |
| Supplied narrative, highlights, SSF copy, volunteer / stall / donation / alumni copy | `src/data/content.ts` |
| Activities directory | `src/data/activities.ts` |
| Participating clubs (add / remove / edit) | `src/data/clubs.ts` |
| Food and stall directory | `src/data/stalls.ts` |
| Performance schedule and categories | `src/data/performances.ts` |
| Sponsorship categories, benefits, opportunities | `src/data/sponsors.ts` |
| Impact statistics (leave `value: null` until verified) | `src/data/impact.ts` |
| Gallery photos and videos (`authentic: true` only for real photos) | `src/data/gallery.ts` |
| FAQs | `src/data/faqs.ts` |
| Previous editions archive (add a new entry at the top) | `src/data/editions.ts` |

Mascot artwork: place the supplied file in `public/images/mascot/` and set `mascotConfig.src`. Until then, a labelled placeholder is shown.

Registration and donation CTAs stay disabled (and labelled "link pending") while their URLs in `links` are empty. Never put an unofficial link there.

## Environment variables

- `DATABASE_URL`: PostgreSQL connection string (already set in `.env`).
- `NEXT_PUBLIC_SITE_URL`: public URL of the live site, used for canonical URLs, the sitemap and Open Graph.
- `NEXT_PUBLIC_GA_ID`: optional GA4 measurement ID (for example `G-XXXXXXXXXX`). Tracks page views, registration CTA clicks, donation CTA clicks, sponsorship enquiry submissions and PDF downloads.

## Enquiries and data

- Sponsorship, alumni and contact enquiries post to `POST /api/enquiries`. Each request is validated on the server and saved to the `enquiries` table only after validation succeeds. A success message is shown only when the server confirms the save.
- To read enquiries: `SELECT * FROM enquiries ORDER BY created_at DESC;`
- Schema changes: edit `src/db/schema.ts`, then run `npx drizzle-kit push`.

## Sponsorship proposal PDF

`GET /api/sponsorship-proposal` generates the proposal from the live configuration and data files. It is marked DRAFT and PROPOSED — SUBJECT TO OFFICIAL APPROVAL until SSF approves it. Update the wording in `src/data/sponsors.ts`, `src/data/content.ts` and `src/config/siteConfig.ts`, then the next download reflects the changes.

## Development

```bash
npm install
npx drizzle-kit push
npm run dev
```

Production check: `npm run build && npm run start`.

## Notes for the SSF team

- No names, logos, club details, statistics, performer names, timings, payment details or email addresses have been invented. Each is a clearly marked placeholder until supplied.
- Sitemap: `/sitemap.xml`. Robots: `/robots.txt` (API routes excluded).
