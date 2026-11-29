# Ana Brockmann Aldasoro

A React and Vite painting portfolio for anabrockmann-art.github.io.

With Node.js 22.12 or newer, run `npm ci` and `npm run dev`. Use `npm run build` to generate the static site in `dist/` and `npm run preview` to check the production build locally.

The GitHub Pages workflow builds and deploys pushes to `main`. Select **GitHub Actions** as the publishing source in the repository’s Pages settings.

Original artwork lives in `public/paintings/`. Edit titles, descriptions, availability, and physical sizes in `src/paintings.js`. Enter sizes with units. Until a size is supplied, the caption displays “Size on request.” The gallery’s desktop and mobile compositions are defined in `src/style.css`. Edit the biography and contact information in `src/ArtistInfo.jsx`.
