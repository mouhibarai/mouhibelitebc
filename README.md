# Mouhib Arari Coaching

A responsive English and Arabic site for Mouhib Arari’s online bodybuilding and physique coaching. It showcases supplied coaching imagery, client transformations, and four training packages. Prospective clients can apply through the intake form or request a free 15-minute call via WhatsApp.

## Run locally

The site uses plain HTML, CSS, and browser JavaScript. It has no package install or build step. With the Netlify CLI installed, run `netlify dev --port 8889` from the repository root and open localhost on port 8889. Netlify publishes the `public/` directory directly.

## Intake and call requests

The intake sends answers to `mouhibarai@gmail.com` through FormSubmit. If the AJAX request cannot be confirmed, the applicant can send the same answers through FormSubmit’s regular POST page. On first use, FormSubmit sends the recipient an activation email. Confirm the form from that inbox before relying on delivery.

WhatsApp links point to `+21624932259`. Applicants can enter a preferred call slot in Tunisia local time; the coach confirms availability separately on WhatsApp. The site does not reserve calendar slots or keep its own copy of submissions.
