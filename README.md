# Hello PP

A phone-first guide to Phnom Penh landmarks. A visitor scans a QR code at a landmark and its page opens. Built with Nuxt 3 and Tailwind CSS as a static site, with no backend.

Live site: https://hello-pp.vercel.app. Every push to `main` updates it.

## Run it locally

You need Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

To build and check the final static site:

```bash
npm run generate   # writes .output/public
npm run preview
```

## Before you publish: replace the placeholders

The history, etiquette tips and nearby places come from `docs/research.md` and were fact-checked online on 22 December 2026; the results are at the end of that file. Hours, prices and walking times still need confirming in person. For new places, `"checked": false` shows a "not yet checked" note until you set it to `true`.

Most photos are openly licensed and credited on `/credits`. The Bassac Lane photo is "All rights reserved" and used with the photographer's permission: keep their written reply. For photos like this, leave `licenseUrl` out of the credit. To list any placeholders:

```bash
grep -rnE "PLACEHOLDER|អត្ថបទបណ្តោះអាសន្ន|-placeholder.svg|\"checked\": false" content/
```

The "Nearby" links open a Google Maps search for the place name. To point at an exact place, replace its `mapsUrl` (Google Maps > Share > Copy link).

## Where things are

| Path | What it holds |
| --- | --- |
| `content/landmarks/*.json` | One file per landmark |
| `content/ui/*.json` | Buttons and headings, one file per language |
| `content/site.json` | The large photo on the home page |
| `content/languages.json` | Languages in the switcher |
| `public/images/`, `public/audio/` | Photos and mp3 files |
| `tailwind.config.ts` | Colours and font |

## Add a landmark

1. Copy `content/landmarks/wat-phnom.json` to a new file, for example `independence-monument.json`. The file name becomes the address: `/landmark/independence-monument`. Use lowercase letters and hyphens, and do not rename it after printing its QR code.
2. Edit the fields:

| Field | Meaning |
| --- | --- |
| `order` | Position on the road map and the all-landmarks page |
| `offRoute` | Set to `true` for every extra place. The five must-visit places are the walking route and leave this out. An extra place appears under "More places" on `/landmarks`, not on the road map, and is not a numbered stop |
| `checked` | `false` shows the "not yet checked" note, `true` hides it |
| `name` | Name in each language |
| `image` | `src` (file in `public/`) and `alt`, a short description of the photo |
| `drawing` | Optional small square drawing for the road map on the home page |
| `audio` | One mp3 path per language. The play button appears once a file is set |
| `facts` | Usual `hours`, `fee`, `time` and optional `dress`, shown at the top. Optional `closed` is a gold badge for a midday break, and `feeShort` a shorter fee for the road map. Confirm these in person |
| `notice` | Optional gold warning, for example a midday closure |
| `history` | 3–4 short paragraphs per language |
| `highlight` | Optional blue panel with `title`, `text` and `url`, for example the walking street at Riverside. Leave it out if not needed |
| `etiquette` | 2–4 short tips per language |
| `nearby` | Places with `name`, `type`, `note` and `mapsUrl`. Optional `image` (same form as above) shows a photo, and `walkMinutes` the walking time |
| `mapsDestination` | What Google Maps searches for: used by "Open in Google Maps" on this page and by the directions from the previous landmark |
| `next` | File name, without `.json`, of the next landmark |
| `nextWalkMinutes` | Optional walking time to the next landmark |
| `nextNote` | Optional advice shown with the next landmark |

3. If the place is on the walking route, set `next` in the stop before it to the new one, so visitors are sent there. For an `offRoute` place, only set its own `next`, for example to `royal-palace`.

The landmark page, its card on `/landmarks` and its QR code are created automatically, and so is its stop on the road map unless it is `offRoute`.

**Photos:** use sharp 4:3 landscape photos, 1600–1920 pixels wide, saved as WebP or JPEG under 400 KB. The current photos also have smaller copies for phones, listed in `widths`; delete `widths` when you add a photo without copies. Put the file in `public/images/` and set `"src": "/images/wat-phnom.webp"`. Keep the landmark near the centre: phones crop the sides, and the name covers the lower part. The "Placeholder photo" label disappears once `src` no longer contains `-placeholder`. The home page photo is set the same way in `content/site.json`. That file also holds the tips, the "If you have more time" list, and the footer details `team`, `contactEmail` and `lastChecked`. Empty footer details stay hidden, and anything you enter there is public.

If the crop hides the main subject, set `position`, for example `"50% 80%"` to keep the lower part.

**Photo credits:** the current photos belong to other people and their licences require the credit, so keep `credit` with each one. When you use your own photo, delete `credit` from that `image`.

**Audio:** put the file in `public/audio/` and set, for example, `"audio": { "en": "/audio/wat-phnom-en.mp3", "km": "" }`. Mono at 64 kbps is enough for speech. It downloads only when the visitor presses play.

## Add a language

The site has English and Khmer. Button text for Chinese, Korean and Japanese is ready in `content/ui-later/`: move a file from there to `content/ui/` instead of doing step 2 below, and ask a native speaker to check it. The landmark names are already in the landmark files.

Example for French:

1. Add it to `content/languages.json`: `{ "code": "fr", "label": "Français" }`
2. Copy `content/ui/en.json` to `content/ui/fr.json` and translate the values, not the keys.
3. In each landmark file, add `"fr"` next to the other languages.

Use the two-letter language code. Missing text appears in English, so you can translate gradually. Audio has no fallback: languages without a file show no play button.

On a first visit the site uses the phone's language if it is available, otherwise English. After that it remembers the visitor's choice.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New > Project** and import the repository.
3. Click **Deploy**. `vercel.json` already contains the build settings.

Every later push to the main branch updates the site.

If you use a custom domain, add the environment variable `NUXT_PUBLIC_SITE_URL` (for example `https://hellopp.com`) under **Settings > Environment Variables** and redeploy, so the QR codes use it.

**Netlify:** import the repository there instead. `netlify.toml` contains the settings.

## Print the QR codes

Open `/qr` on the published site. It has a code for the home page (good for slides) and one for each landmark. Check the website address, then print (one code per sheet) or download PNG files for slides. The home page does not link to `/qr`, but anyone with the address can open it.

Each code ends in `?from=sign`, which is how scans are counted. Codes made before this was added still open the right page, but count as normal visits.

Decide on the final domain before printing: the codes contain the full address. Scan every printed code with a phone before putting it up.

## Count scans and languages

The site uses Vercel Web Analytics, which sets no cookies. Turn it on once: open the project on [vercel.com](https://vercel.com), choose **Analytics** and click **Enable**, then redeploy. The numbers appear there under **Pages**:

| Page name | Meaning |
| --- | --- |
| `/scan/wat-phnom/km` | Someone scanned the Wat Phnom code; the site opened in Khmer |
| `/landmark/wat-phnom/en` | Someone opened the page another way, in English |
| `/scan/home/en` | Someone scanned the home page code |

A scan is one opening, not one person. The language is the one shown when the page opened, so later switches are not counted. Ad blockers can hide some visits. The code is in `plugins/analytics.client.ts`.
