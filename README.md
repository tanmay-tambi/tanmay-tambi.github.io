# tanmaytambi.in

Personal site of Tanmay Tambi. Plain HTML, CSS and a little JavaScript: no build step, no dependencies. GitHub Pages serves the `main` branch as is, so a change goes live a minute or two after you commit it.

| To change | Edit |
|---|---|
| Homepage text | `index.html` |
| Dikra case study | `dikra/index.html` |
| Colours | the variables at the top of `css/site.css` |
| Menu, photo reveal, video, copy-email button | `js/site.js` |
| Resume | replace `assets/tanmay-tambi-resume.pdf`, keeping the same file name |
| Titles, descriptions and structured data | the `<head>` of each page; keep them true to what the page says |
| Page dates for search engines | `lastmod` in `sitemap.xml` and `dateModified` in the page `<head>` |
| Photos | `assets/img/` (WebP, named for what they show; the number in a file name is its width in pixels) |

- **Add a venture:** copy one `<li>` inside `<ul class="ventures">` in `index.html`.
- **Add a job:** copy one `<article>` under "Work experience".
- **After changing the CSS or JavaScript:** raise the number in `?v=11` in the three HTML files, so returning visitors get the new version.
- **Do not delete `CNAME`:** it connects the site to tanmaytambi.in.

Keep it light. The page is about half a megabyte and scrolls smoothly on laptops without graphics acceleration. Avoid adding effects that run while people scroll.

Fonts: Anek Latin and Anek Gujarati by Ek Type, SIL Open Font License.
