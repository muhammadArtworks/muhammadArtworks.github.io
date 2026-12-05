# CV Studio Dubai (cvstudio.qzz.io)

Static website for GitHub Pages. No build step, no frameworks.

## Files
- `index.html` - the main one-page site (hero, UAE CV guide, pricing, about and services, reviews, FAQ, CV upload, contact form)
- `terms.html`, `privacy.html`, `project.html` (ATS guide), `404.html` - standalone pages in the same design
- `css/styles.css` - all styling (colours are variables at the top)
- `js/scripts.js` - language switch, mobile menu, CV upload, contact form, pop-ups
- `js/ar.js` - Arabic text (key = exact English text on the page)
- `js/ar-extra.js` - extra Arabic text for the checker page and newer sections (same key rule; never overrides ar.js)
- `checker.html` - free ATS CV checker (runs in the browser, nothing is uploaded)
- `fonts/` - Frutiger LT Arabic 65 Bold (Arabic headings and buttons)
- `images/` - logo, favicons, share image, review photos, real project image
- `docs/cv-upload-apps-script.gs` - the Google Apps Script that receives CV uploads
- `CNAME`, `robots.txt`, `sitemap.xml`

## Common edits
- Prices: search `AED 99` and `AED 149` in `index.html` (and the matching Arabic in `js/ar.js`).
- WhatsApp number: search `971566601998` in `index.html` and `js/scripts.js`.
- CV upload address: `UPLOAD_ENDPOINT` at the top of `js/scripts.js`.
- Contact form key: the `access_key` value inside `#contactForm` in `index.html` (Web3Forms).
- Changing an English sentence? Change the same sentence as the key in `js/ar.js`, otherwise it will not translate.
