This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Content dashboard (`/admin`)

Homepage copy, the solution pages, contact details and SEO titles/descriptions are editable at `/admin`, as are the **news** (`/news`), **articles** (`/articles`) and **gallery** (`/gallery`) sections.

- **Edit on the page:** `/admin/edit` opens the real site in edit mode. Click any outlined text to change it, use the small controls to add, move or remove list items, then press **نشر** in the bottom bar. Nothing goes live until you publish. The form editors are still there for fields that don't appear on the page (SEO, menu text).
- **Images:** the five product images on the homepage can be replaced on the page (button **تغيير الصورة**) or in the form, with an editable description (alt text). An image replaced or reset is deleted from `data/uploads/` once nothing uses it. The logo and the animated illustrations are part of the code.
- **Solutions:** add, delete and reorder them under **الحلول**. A new solution starts from a template copy and a generic illustration; the original six keep their custom illustrations. **استعادة الحلول الأصلية** brings the original six and their order back.
- **Setup:** copy `.env.example` to `.env.local` and set `ADMIN_PASSWORD` and `SESSION_SECRET` (32+ characters). Restart the server after changing them.
- **Storage:** edits are saved in SQLite at `data/site.db` (override with `CONTENT_DB_PATH`). Back up this file; it is not in git. On a fresh database the site shows the original copy from `lib/content/defaults/`.
- **Uploads:** images go to `data/uploads/` (override with `UPLOAD_DIR`) and are served at `/media/<file>`. JPG, PNG, WebP and GIF only (checked by file content), 5 MB max; SVG is refused. Back this folder up together with the database.
- **Share images:** set `SITE_URL` to the public address so `og:image` links are absolute.
- **Article/news body format:** blank line = paragraph, `## ` heading, `### ` sub-heading, `- ` bullet, `> ` quote. Text is never rendered as HTML.
- **Publishing:** saving refreshes the affected static pages immediately; no rebuild needed.
- **Hosting:** needs a persistent disk (VPS/Docker volume). Serverless hosts such as Vercel cannot keep the SQLite file.
- **Requires Node.js 20.9+.**

Code map: `lib/content/` (types, defaults, schemas, SQLite store), `lib/entries/` (news/articles/gallery store and uploads), `app/(media)/` (public news/articles/gallery pages), `lib/auth/` (session cookie, login limiter), `proxy.ts` (guards `/admin`), `app/admin/` (dashboard pages and Server Actions), `components/admin/` (schema-driven editor), `components/edit/` (on-page editing).

Actions that change content return `redirectTo` for the client to follow; they don't call `redirect()`. In this Next.js version a redirect from a client-invoked action can lose the cache refresh and leave public pages stale.
