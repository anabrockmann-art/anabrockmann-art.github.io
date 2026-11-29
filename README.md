# Ana Brockmann Aldasoro

A React and Vite painting portfolio for anabrockmann-art.github.io.

With Node.js 22.12 or newer, run `npm ci` and `npm run dev`. Edit the React source in `src/` and use the local URL printed by Vite.

GitHub Pages publishes the root of `main`. Run `npm run build` after editing and commit the generated `index.html` and `public/assets/` alongside the source. A push to `main` publishes those files automatically. Use `npm run preview` to check the production build locally. CI checks that the committed output matches the source.

Original artwork lives in `public/paintings/`. Edit titles, descriptions, availability, and physical sizes in `src/paintings.js`. Enter sizes with units. Until a size is supplied, the caption displays “Size on request.” The gallery’s desktop and mobile compositions are defined in `src/style.css`. Edit the biography and contact information in `src/ArtistInfo.jsx`.
