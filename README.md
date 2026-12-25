# tanmaytambi.in

Personal site of Tanmay Tambi, designed as a product on a shelf. GitHub Pages serves the `main` branch as is, so a change goes live a minute or two after you commit it.

## Where things are

| To change | Edit |
|---|---|
| Homepage text | `index.html` |
| Dikra case study | `dikra/index.html` |
| Colours, type sizes, buttons | the variables at the top of `css/site.css` |
| Homepage layout | `css/home.css` |
| Menu, video, copy-email button | `js/site.js` |
| 3D can and scroll animation | `src/home.js`, then rebuild (below) |
| Can labels for the four flavours | `assets/3d/label-*.webp` (2048 x 1222, front in the middle) |
| Resume | replace `assets/tanmay-tambi-resume.pdf`, keeping the same file name |

Do not delete `CNAME`: it connects the site to tanmaytambi.in.

Text and photos need no build step. Only the 3D can does:

    cd src
    npm install
    npm run build

That writes `js/home.js`. Do not edit that file by hand.

## Add a milestone

Copy one `<li>` inside `.rail` in `index.html`. The timeline grows by itself.

## How it copes with different devices

- Normal browsers get the live 3D can.
- Browsers without 3D support, or too slow for it, get the same show drawn from `assets/3d/turn-*.webp`, photos of the can from every angle. If you change a can label, those photos need to be taken again.
- Visitors who ask their device for less motion get the same content as a normal scrolling page.

Add `?flat` to the address to see the second version.

## Preview on your computer

Run `python3 -m http.server` in this folder and open http://localhost:8000.

## Credits

Anek Latin and Anek Gujarati by Ek Type (SIL Open Font License). three.js (MIT).
