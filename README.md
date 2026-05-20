# Scroll The Wheel — Marketing site

Next.js marketing and legal pages for **Scroll The Wheel**, styled to match the mobile game (`../spinwheel`).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Product landing — game pitch, loop, features |
| `/support` | FAQ and contact |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Service |
| `/cookies` | Cookie Policy |

## Stack

- [Next.js](https://nextjs.org) (App Router)
- [Tailwind CSS](https://tailwindcss.com) v4
- [shadcn/ui](https://ui.shadcn.com)

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customize

Edit contact emails and copy in `src/lib/site.ts`.

Visual tokens mirror the game: `#1a1428` background, ink borders, neon yellow/cyan accents, Bebas Neue display type.
