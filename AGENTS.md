# Project Guide

- This is a static Netlify site. `netlify.toml` publishes `public/` directly with no build step, server, or database.
- `public/index.html` contains the English source copy, Arabic translations in `data-*-ar` attributes, package values, form fields, and SVG icons. Keep option values stable across languages for email delivery. Update booking link values and intake options together when changing packages.
- `public/style.css` defines the layout, direction-aware styles, reduced-motion behavior, and impact effect. Prefer logical properties and make sure changes work on narrow screens in both directions.
- `public/site.js` manages language switching, gallery controls, booking, and FormSubmit AJAX. Keep the native form action as a fallback and avoid automatic retries after unconfirmed requests that could create duplicate applications.
- `public/img/` holds optimized assets from the supplied images and HTML. Add actual transformation artwork rather than passing off empty slots as results. Keep decorative weight cutouts non-interactive and hidden from assistive technology.
