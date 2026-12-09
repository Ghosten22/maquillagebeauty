# Maquillage Beauty website

A multi-page booking site for **Maquillage Beauty** (Victory Gardens, Arima, Trinidad & Tobago).
Every Book button opens the salon's Fresha booking page in a new tab.

## Pages

| File | Page |
|---|---|
| `index.html` | Home: banner slideshow (video first, then lash and brow slides), treatments, most booked, about, hours |
| `services.html` | Treatments & prices, in tabs by category |
| `gallery.html` | Our work, with Lashes / Brows / Waxing filters and a full-screen photo viewer |
| `about.html` | About the studio and what we do |
| `contact.html` | Opening hours, map and how booking works |
| `404.html` | Shown by GitHub Pages for any broken link |

Shared files: `assets/styles.css` (all styling), `assets/site.js` (menu, slideshow, tabs, gallery, content loading), `images/` (logo, badge and portfolio photos), `content.json` (editable content), `.pages.yml` (CMS setup).

Price links can open a specific tab, for example `services.html#lash`, `#brow`, `#wax`, `#makeup`, `#body`, `#cluster`, `#consult`.

## Publish on GitHub Pages

1. Open the repository, click **Add file → Upload files**.
2. Drag in **everything** from this folder: the six `.html` files, `content.json`, `.pages.yml`, `README.md`, and the `assets` and `images` folders.
3. Commit. The site updates in a minute or two. Hard-refresh (Ctrl+Shift+R) to see it.

`.pages.yml` starts with a dot, so some computers hide it. Turn on "show hidden files" if you can't see it.

To preview on your own computer, open `index.html` from inside this folder. The pages, photos and links all work locally. Prices, hours and text come from the built-in copy until the site is online, where `content.json` takes over.

## Let the client edit the site herself (Pages CMS, free)

1. She creates a free account at github.com.
2. In the repo: **Settings → Collaborators → Add people**, enter her username. She accepts the invite.
3. She signs in at app.pagescms.org with GitHub and opens the repository.

She'll see a **Website Content** form. Changes she saves appear on every page that shows that content:

- Tagline and subheading (home), rating and review count (top strip on every page)
- Services and prices (Treatments page)
- Portfolio photos and captions (Our work page)
- About text (home and About page)
- Opening hours and address (home, About and Visit pages)
- The Fresha booking link (every Book button)

The slideshow's lash and brow slides, "Most booked" cards and page headings are part of the design and are edited in the HTML.

## Hero video

The video is the first slide of the home page slideshow, full-width behind the tagline. It stays up for 10 seconds, pauses while the other slides show, and the slideshow's pause button stops it too. It plays `videos/hero.mp4` if that file exists in the repo, otherwise a stock clip. If neither loads, the brow lamination photo shows instead. To use the salon's own clip, upload it as `videos/hero.mp4` (MP4/H.264, 10 to 20 seconds, under 10 MB).
