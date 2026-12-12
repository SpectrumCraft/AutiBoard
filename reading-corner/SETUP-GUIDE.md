# AutiBoard: setup guide

**Total cost: about US$10.50 a year (around ₹900) for a .com domain. Hosting is free.**

| Item | Where | Cost |
|---|---|---|
| Hosting | Cloudflare Pages | Free (unlimited visits) |
| Domain (.com) | Cloudflare Registrar | About $10.44/yr, renews at the same price |
| Read-aloud voices | Built into the tablet or phone | Free |
| Optional login wall | Cloudflare Access | Free for up to 50 people |

> Why .com on Cloudflare and not a cheap .in? Offers of .in for ₹199–₹299 apply to the first year only. Renewals usually cost ₹700–₹900, so after year one you pay about the same as a .com. Cloudflare sells domains at cost, so the price does not jump after the first year, and the domain and hosting sit in one dashboard. As far as I know, Cloudflare does not sell .in. If you want .in anyway, see section 3B.

---

## 1. Put the site online (free, deploys from GitHub)

Every push to `main` deploys the site; other branches get a preview version you can test on the tablet first.

1. Go to **dash.cloudflare.com** → **Workers & Pages** → **Create application** → **Import a repository**.
2. Connect GitHub and pick the `AutiBoard` repository.
3. Settings:
   - Project name: `autiboard` (must match `name` in `wrangler.jsonc`)
   - Build command: `python3 reading-corner/tools/build_sw.py`
   - Deploy command: `npx wrangler deploy` (the default)
   - Root directory: leave empty
4. Click **Create and deploy**. The site appears at `https://autiboard.<your-subdomain>.workers.dev`. `wrangler.jsonc` tells Cloudflare to serve the `reading-corner/reading-site` folder.

The build command stamps `sw.js` with the commit id and the list of app files, so each release gets a fresh offline cache and the app shows "Update available. Tap to reload".

> Your old drag-and-drop Pages project stays as it is. Once the new one works, remove the custom domain from the old project, add it to the new one (**Settings → Domains & Routes**), and delete the old project.

To test locally: `cd reading-corner/reading-site && python3 -m http.server 8000`, then open `http://localhost:8000`. After changing files, run `python3 reading-corner/tools/build_sw.py` if you want to test offline mode.

---

## 2. Buy the domain (about $10.44/yr)

1. In Cloudflare, go to **Domain Registration → Register Domains**.
2. Search for a name such as `readwithaarav.com` (use your own wording). Avoid the child's full name if you plan to share the link widely.
3. Pay with a card, keep **auto-renew ON**, and leave the default WHOIS privacy turned on.

## 3A. Connect the domain to the site

1. Go to **Workers & Pages → reading-corner → Custom domains → Set up a custom domain**.
2. Enter `readwithaarav.com` and click **Continue → Activate domain**. Cloudflare adds the DNS record for you.
3. Repeat for `www.readwithaarav.com` if you want both addresses to work.
4. Wait 5–30 minutes. The padlock (HTTPS) is added automatically.

## 3B. (Only if you bought a .in elsewhere, for example GoDaddy or Hostinger)

1. In Cloudflare, click **Add a domain**, enter the .in name and choose the **Free** plan.
2. Cloudflare shows two nameservers, for example `ada.ns.cloudflare.com`.
3. At your registrar, replace the existing nameservers with those two.
4. Once Cloudflare shows the domain as **Active** (usually within a few hours), follow 3A.

## 4. Set up the tablet (one time)

- **Make it an app:** open the site, then use **Share → Add to Home Screen** (iPad) or **⋮ → Add to Home screen / Install app** (Android). It then opens full screen, without the browser bar, and keeps working offline after the first visit.
- **Hindi voice:**
  - iPad: Settings → Accessibility → Spoken Content → Voices → **Hindi** → download *Lekha*.
  - Android: Settings → System → Languages → Text-to-speech → Google → Install voice data → **Hindi (India)**.
  - To check which voices the site found, open **For grown-ups** at the bottom of the home screen.
- **Stay in the app:** use **Guided Access** (iPad: Settings → Accessibility → Guided Access) or **Screen pinning** (Android) so the child can't leave the reading app.
- **Speed and auto-read:** set both under **For grown-ups**. The default is Slow, with auto-read on.

## 5. Add or change stories

1. Open `data/stories.json` in any text editor (TextEdit set to plain text, Notepad, or VS Code).
2. Copy an existing story block from `{` to `},` and paste it below. Keep the commas between blocks: JSON is strict.
3. Give it a new `id`, set its `category` (`"social"`, `"reading"` or `"favourites"`), and change the text.
4. Every text is an object with one key per language: `{ "en": "Our kitchen.", "no": "Kjøkkenet vårt." }`. English (`en`) is required; `no` (Norsk) and `hi` (Hindi) are optional and fall back to English.
5. Every slide has an `id` that never changes once published (progress will point at it later).
6. **Real photos:** put `kitchen.jpg` into `images/`, then use `{ "id": "kitchen", "img": "images/kitchen.jpg", "text": { "en": "Our kitchen.", "no": "Kjøkkenet vårt." } }` in place of `pic`. Photos of the child's own home, school and people work best for social stories.
7. Commit and push to `main`; Cloudflare deploys it.

You can also send me text, photos or topics and I will return an updated `data/stories.json`.

## 5B. See & Say pictures

1. Open `IMAGE-BRIEFS.md`. It lists 16 file names, each with a copy-paste AI prompt and the answers the picture has to show.
2. Make or find each picture, check the counts and colours, and save it as a 4:3 JPG under 300 KB with the **exact** file name, for example `park-swings.jpg`.
3. Put the files in `reading-site/images/see-say/` and upload the folder again (step 5.5).
4. Any card still waiting for its picture shows an emoji stand-in, so you can add pictures a few at a time.
5. **New card:** copy any `{ "id": ..., "img": ... }` block in the See & Say part of `data/stories.json`, then change the id, the file name, the sentence and the four `q` entries. Each entry needs a question `text` and an answer `a`, both as `{ "en": ..., "no": ... }`.

## 6. Privacy (recommended if you add family photos)

The site is hidden from Google (`noindex`), but anyone who has the link can open it. To limit it to family:

1. In Cloudflare, go to **Zero Trust → Access → Applications → Add an application → Self-hosted**.
2. Domain: `readwithaarav.com`. Policy: **Allow**, with your family members' emails listed under **Include → Emails**.
3. Visitors then enter their email and type a one-time code. The code login lasts for the session length you choose (for example, 1 month), so the tablet won't keep asking.

## Built-in design choices

- One idea per slide, with a big picture and 1–3 words. Tapping the picture or a word reads it again.
- No animations, sudden sounds or autoplay before a tap. Muted sage-and-paper colours.
- Progress dots show how many pages are left, and every story ends on a calm "All done!" page.
- Large ◀ ▶ buttons, swipe left/right, and keyboard arrows. 🏠 always goes back to the library.
- The Andika font is designed for beginning readers (for example, its "a" has the single-storey shape children learn to write).
