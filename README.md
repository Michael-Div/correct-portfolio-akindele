# Akindele Michael — Portfolio Website

## Run locally
Open `index.html` in VS Code with Live Server, or open it directly in a browser.

## Deploy to GitHub + Vercel
Upload the entire folder contents to a GitHub repository. Import that repository into Vercel.
No build command is required. Set the output directory to `.` (root) if Vercel asks.

## Files
- `index.html` — homepage
- `projects.html` — projects, ad-platform screenshots, creatives and landing pages
- `assets/site.css` — shared responsive styling
- `assets/site.js` — menu, scroll reveal, counters, project filters and screenshot lightbox
- `assets/google-ads-dashboard-sample.png` — supplied Google Ads screenshot used as a temporary sample
- `assets/Akindele-Michael-CV.pdf` — downloadable CV

## Replace project images
1. Put your replacement screenshots and creatives in `assets/`.
2. Open `projects.html`.
3. Search for `google-ads-dashboard-sample.png` and replace the relevant `src` with your own image path.
4. The same Google Ads sample is repeated intentionally in the other platform cards until you replace it. Do not leave it as evidence of other platforms.
5. For creatives, replace each `.creative-placeholder` block with an `<img>` element, using a file in `assets/`.
6. For landing pages, update each card title, description and technology tags. Replace the `href="#"` link with the real landing page URL when available. Leave expired pages without a live link.

## CV
The navbar download button points to `assets/Akindele-Michael-CV.pdf`. Replace that file with an updated CV using the same filename if you revise your resume.

## Notes
- The layout is responsive for desktop, tablet and mobile.
- HTML and vanilla JavaScript power the site. Tailwind CSS is included via its CDN, with a shared custom CSS layer for the bespoke dark theme, responsive layouts and animations.
- Google Fonts load from Google Fonts CDN; if offline, system fonts are used.
