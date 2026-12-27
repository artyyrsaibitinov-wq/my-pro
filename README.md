# Rolls-Royce — independent showcase\n\nRussian React + Vite concept site. It is not an official Rolls-Royce website or dealership.\n\nRun locally: `npm install`, then `npm run dev`. Build with `npm run build`.\n\nIncludes detail routes, filters, 2–3 model comparison, gallery lightbox, Bespoke visual-choice demo, responsive menu, and a validated form that prepares an email draft. The three photos in `public/assets` were provided by the user. Other images and the Phantom film are linked from Rolls-Royce sources.\n\nBlack Badge Phantom is explicitly marked as absent from the current official line-up. Direct mail delivery requires an approved backend/provider. Replace the example sitemap domain before deployment.
## Deploy to Vercel

1. Push the `main` branch to GitHub.
2. In Vercel, choose **Add New → Project**, import this repository, and select the `main` branch.
3. Keep the detected **Vite** framework preset. Vercel builds with `npm run build` and serves `dist`.
4. Deploy. After Vercel assigns the production URL, update the example URL in `public/sitemap.xml` (and the sitemap reference in `public/robots.txt`, if needed).

No environment variables are required for the current site.
