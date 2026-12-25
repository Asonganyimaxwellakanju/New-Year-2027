# A Little Surprise for You: New Year 2027

An interactive greeting: a sealed envelope, a clock striking midnight, and a letter.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Sending it

Open `/send`, type a name, and send that person their own link (`/for/Ama`).
The page is not linked from the greeting or listed by search engines, but it has
no password: it only makes links, so nothing private is stored there.

## Make it yours

| What | Where |
| --- | --- |
| Every word, the fortunes and the WhatsApp messages | `src/lib/content.ts` |
| Timing of the opening and reveal | `src/lib/timeline.ts` |
| Colours, fonts, metallic effect | `src/app/globals.css` |
| Music (*Auld Lang Syne*, synthesised in the browser) | `src/lib/musicBox.ts` |
| Link preview image | `src/app/opengraph-image.png` |

## Publishing

There is no database, but the personal pages (`/for/Name`) need a host that runs Next.js. Vercel works with no configuration.
On any other host, set `NEXT_PUBLIC_SITE_URL` (e.g. `https://example.com`) before
building, so that WhatsApp can load the preview image.
