# Maquillage Beauty — Booking Website

A single-page booking site for **Maquillage Beauty** (Victory Gardens, Arima, Trinidad & Tobago).
All booking buttons open the salon's live Fresha booking page in a new tab.

## Files

- `index.html` — the website (design + layout)
- `content.json` — the editable content (text, prices, hours, photo links). The site loads this on every visit.
- `.pages.yml` — configuration for the Pages CMS editing interface
- `images/` — folder where photos uploaded through the CMS are stored

Upload **all of these** to the repository root.

## Let the client edit the site herself (Pages CMS, free)

The site's words, prices, hours, and photos live in `content.json`, and [Pages CMS](https://pagescms.org) gives her a friendly form to edit it — no code, no Git.

**One-time setup:**

1. Your client creates a free account at [github.com](https://github.com) (just username/email/password).
2. In your repo: **Settings → Collaborators → Add people** → enter her GitHub username. She accepts the emailed invite.
3. She goes to [app.pagescms.org](https://app.pagescms.org), clicks **Sign in with GitHub**, and authorizes it.
4. She opens the `maquillagebeauty` repository in Pages CMS. She'll see a **Website Content** form with sections for the hero text, services and prices, portfolio photos, about text, and opening hours.

**Her editing routine:** change what she wants → click **Save** → the live site updates automatically within a minute or two. Photo uploads happen right in the form (the Photo field), and they're stored in the `images/` folder.

**What she can edit:** tagline, subheading, rating/review numbers, every service and price, portfolio photos and captions, about paragraphs, opening hours, the location note, and the Fresha booking link.

**What she can't break:** the design, layout, colors, video, and logo are all locked inside `index.html`, which the CMS doesn't touch.


## Publish it free with GitHub Pages (2 minutes)

1. Sign in at [github.com](https://github.com) and click **New repository** (the **+** in the top-right).
2. Name it `maquillage-beauty` (any name works), keep it **Public**, and click **Create repository**.
3. On the new repo page, click **uploading an existing file**, drag in `index.html` (and this `README.md` if you like), then click **Commit changes**.
4. Go to **Settings → Pages** (left sidebar).
5. Under **Build and deployment**, set Source to **Deploy from a branch**, choose branch **main** and folder **/ (root)**, then click **Save**.
6. Wait about a minute, then refresh — your live link appears at the top:
   `https://YOUR-USERNAME.github.io/maquillage-beauty/`

Send that link to your client. Any time you upload a new `index.html`, the site updates automatically.

## Swapping in real photos

- **Portfolio:** in `index.html`, find the six `<img src="https://images.unsplash.com/...">` tags in the Portfolio section and replace each `src` with the salon's own photo (a file you upload to the repo, e.g. `src="photos/lashes-1.jpg"`, or any image URL). If an image ever fails to load, a pink gradient tile shows instead, so nothing breaks.
- **About photo:** the large photo above the About section currently uses the salon's Fresha profile image — replace its `src` the same way.

## Editing services & prices

Prices live in the Services section of `index.html` as plain text — edit them directly. The Fresha booking link is defined once in the `<script>` at the bottom (`BOOKING_URL`), so changing it there updates every Book button.

## Adding the hero background video

The hero is pre-wired for a background video. To activate it:

1. In the repo, click **Add file → Upload files** and create a folder by typing `videos/hero.mp4` as the target path when uploading your video (or upload it inside a `videos` folder).
2. That's it — the site detects the file and plays it automatically as a muted, looping background with a dark overlay so the headline stays readable. Until the file exists, the hero keeps its clean black-and-pink look.

Video tips: use MP4 (H.264), 10–20 seconds, ideally under 10 MB (GitHub caps files at 100 MB). Landscape orientation works best. A quick compress with [handbrake.fr](https://handbrake.fr) or an online compressor keeps load times snappy. The video is hidden for visitors who have "reduce motion" enabled on their device.
