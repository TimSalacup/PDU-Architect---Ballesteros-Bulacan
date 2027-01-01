# PDU Architect | private pitch

Use Node 22 or 24. Run npm ci, then npm run dev, then visit http://localhost:3000. Run npm run build to create the static out directory. Serve it at a domain root. To test on a phone on the same trusted Wi-Fi, run npm run dev -- --hostname 0.0.0.0 and open the Network URL printed in the terminal. Stop with Ctrl+C.

- Edit app/content.js for the project list, order, descriptions, contact details, services and process. The first three entries make up the hero. Enter the mobile number in international format and the entire verified Messenger URL to enable each link. Empty fields use the demo dialog.
- Edit app/portfolio.jsx for the studio, design philosophy, wordmark and slideshow. Replace the approximate logo with approved artwork before going live. app/globals.css holds typography, layout and motion. Images are under public/images by original number. No generated video, external APIs, cookies for tracking or paid services are required.
- The private pitch uses provisional project names, roles, text and media classifications. Check all with Paul, including exact brand, qualifications, location, business contacts, permission for every image, AI disclosure and any visible third-party brands or people. No testimonials are included.
- Keep the preview private. It has noindex metadata in app/layout.jsx, which alone will not restrict access. After approval, set indexing, domain, canonical URLs and sitemap for launch. Analytics and Search Console are not connected.
