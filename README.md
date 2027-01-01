# HiEnterprises™ website

The website for The Highland Cafe™ Enterprises and its brands. It's live at https://hienterprises.github.io

## Run it on your computer

You need [Node.js](https://nodejs.org). The first time, run `npm install`.

The website shares HiOSMobile's accounts, so it also needs a file called `.env` in this folder. Copy the six lines that start with `VITE_FIREBASE_` from HiOSMobile's `.env`. Never put this file on GitHub.

Then run:

```bash
npm run dev
```

Open the address it shows. The page updates whenever you save a file.

Log-in only works at addresses that are allowed in Google Cloud, in the website restrictions of the API key.

## Where things are

| To change | Go to |
| --- | --- |
| The words on a page | `src/brands/<brand>/text.js` |
| A brand's top bar or logo | `src/brands/<brand>/site.js` |
| The list of brands on the home page | `src/brands/brands.js` |
| Links to pages inside HiOSMobile | `src/brands/hiosmobile/appLinks.js` |
| The HiMaterial versions | `src/brands/hiosmobile/versions.js` |
| The layout of a page | the `.jsx` files in `src/brands/<brand>` |
| Page addresses | `src/App.jsx` |
| Panels, buttons, cards and other parts | `src/shared/parts.jsx` |
| The HiMaterial design | `src/shared/himaterial.css` |
| Animations and the highlight | `src/motion` |
| Log-in and account settings | `src/account` |
| Wallpapers, colours and ease of access | `src/themes` |
| Pictures | `public/assets/pics/<brand>` |

`main` is the HiEnterprises™ site itself. weB&B is in `webandb`, but its addresses still start with `/worsteastern` so that old links work.

MyLad has its own design in `src/brands/mylad`. It's ugly on purpose.

## Add a page

1. Copy a page in the brand's folder, such as `src/brands/hicafe/Barista.jsx`, and rename it.
2. Add its words to the brand's `text.js`.
3. Add its address to `src/App.jsx`, next to the brand's other pages.
4. To show it in the top bar, add it to the brand's `site.js`.

## Add a brand

1. Copy a small brand's folder, such as `src/brands/cafefiesta`, and rename it.
2. Change the words, name, logo and links.
3. Add its address to `src/App.jsx`, like CafeFiesta's.
4. Add it to `src/brands/brands.js`.

## Add a picture, icon or wallpaper

- **Picture:** put it in `public/assets/pics`, then use its address without `public`, such as `/assets/pics/hicafe/logo.png`. Keep pictures under about 300 KB so pages load quickly.
- **Icon:** follow the note at the top of `src/shared/Icon.jsx`.
- **Wallpaper:** run `npm run add-wallpaper` with the picture's location (Mac only), then add it to `src/themes/themeList.js`. Its colours go in `src/themes/colours.css`.

## Publish it

```bash
npm run build
```

```bash
npm run deploy
```

`build` makes the finished site, and `deploy` puts it on the `gh-pages` branch, which GitHub shows to everyone. It can take a few minutes to appear. Always build first, or the old version is published again.

Publishing doesn't save your code to GitHub. Commit and push that as usual.
