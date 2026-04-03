# Vanessa Hopkins — Portfolio

Minimal portfolio site built with **Next.js 14**. No CMS, no database, no accounts. All content lives in three TypeScript files. Deploy to Vercel in under 5 minutes.

---

## Setup

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` — that's it. No environment variables needed.

---

## Adding & editing content

All content is in the `/data` folder. Open the files in any text editor.

### Projects → `data/projects.ts`

Each project looks like this:

```ts
{
  slug: 'studio-branding',        // URL: /work/studio-branding
  title: 'Studio Branding',
  category: 'Identity',
  year: 2024,
  order: 1,                       // display order (lower = first)
  description: [
    'First paragraph of text.',
    'Second paragraph of text.',
  ],
  credits: [
    { role: 'Design', name: 'Vanessa Hopkins' },
    { role: 'Client', name: 'Atelier West' },
  ],
  coverImage: '/images/studio-branding/cover.jpg',
  images: [
    { src: '/images/studio-branding/01.jpg', alt: 'Stationery system' },
    { src: '/images/studio-branding/02.jpg' },
  ],
  link: 'https://example.com',    // optional — shows a "View project" button
},
```

### Etc. → `data/etcPosts.ts`

Same structure as projects. If you add a `link:` field, clicking the card in the Etc. grid opens that URL directly instead of a detail page.

### About → `data/about.ts`

```ts
{
  bio: ['First paragraph.', 'Second paragraph.'],
  services: ['Brand Identity', 'Editorial Design'],
  clients: ['Client A', 'Client B'],
  email: 'you@example.com',
  instagram: 'yourhandle',   // without @
  cv: '/cv.pdf',             // place your CV in /public/cv.pdf
}
```

---

## Adding images

Put your images in the `/public/images/` folder. Reference them with a leading `/`:

```
/public/images/studio-branding/cover.jpg  →  '/images/studio-branding/cover.jpg'
/public/cv.pdf                            →  '/cv.pdf'
```

Any format works (JPG, PNG, WebP). JPG or WebP at 2x the display size is a good rule of thumb — e.g. 2400px wide for cover images.

---

## Deploying to Vercel

1. Push your project to a GitHub repository
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo
3. Click **Deploy** — no environment variables needed

Vercel will automatically rebuild and redeploy whenever you push a change (e.g. adding a new project).

---

## Customisation

| What | Where |
|---|---|
| Your name in the nav | `components/Navigation.tsx` |
| Site title & meta description | `app/layout.tsx` |
| Fonts | `app/layout.tsx` — swap `Space_Grotesk` for any Google Font |
| Background colour | `app/globals.css` — change `#f8f7f5` |
| Number of Etc. columns | `app/etc/page.tsx` — edit the grid class |
| Project image aspect ratio | `app/work/[slug]/page.tsx` — edit `style={{ aspectRatio }}` |
