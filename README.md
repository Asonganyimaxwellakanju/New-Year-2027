# New Year Wishes 2027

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

The envelope stays sealed until 00:00 on 1 January 2027, by the clock on the
visitor's own phone (`src/lib/lock.ts`). Add `?preview` to a link to look inside early.

## Make it yours

| What | Where |
| --- | --- |
| Every word, the fortunes and the WhatsApp messages | `src/lib/content.ts` |
| Timing of the opening and reveal | `src/lib/timeline.ts` |
| Colours, fonts, metallic effect | `src/app/globals.css` |
| Music (*Auld Lang Syne*, synthesised in the browser) | `src/lib/musicBox.ts` |
| Link preview image | `src/app/opengraph-image.png` |

## Publishing

There is no database, but the personal pages (`/for/Name`) need a host that runs Next.js. Pushing to `main` updates https://maxglobaltech.vercel.app.
If the site moves, change the address in `src/lib/site.ts`.
