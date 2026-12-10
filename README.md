# Portfolio site

Plain HTML + CSS. No build step, no frameworks.

## Structure

```
index.html       Home page
about.html       About me, certifications, skills, background
services.html    Services offered
css/style.css    All styling (colours/fonts are at the top under THEME)
images/          Put profile.jpg here
cv.pdf           (optional) your CV, linked from the About page
```

## Before publishing: replace placeholders

Search all files for these and replace them:

- `Your Name` / `yourname`
- `you@example.com`
- `your-profile` (LinkedIn and Microsoft Learn links)
- `your-username` (GitHub)
- `20XX` in the About timeline

## Adding things later

- **New cert:** in `about.html`, copy an `<article class="card">` block in the Certifications section. Use `badge--earned` or `badge--progress`.
- **New service:** in `services.html`, copy an `<article class="card">` block.
- **New service category:** copy a whole `<section>` in `services.html`.
- **New skill:** add an `<li>` in the Skills list.
- **New page:** copy `services.html`, change the content, and add a link to it in the nav on every page.
- **Change colours:** edit the variables at the top of `css/style.css`.

## Hosting on GitHub Pages

1. Create a repo named `your-username.github.io` (gives you `https://your-username.github.io`).
2. Upload all these files to the root of the repo.
3. Go to **Settings → Pages**, set Source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Wait a minute or two, then visit your URL.
