# AI To Work — isolated revision preview

The original design, stylesheet rules and embedded image bytes are preserved. This is a **preview**, not a production booking service. It does not save customer requests, take payment, or send messages. Every route is noindex; no real credentials or customer information are included.

## Run
Node 24+; no external dependencies required.

```sh
npm run build
npm test
npm run dev
```

## Deploy
Build output is `dist/server/index.js`, a Cloudflare Worker ES module. The Sites hosting manifest is `.openai/hosting.json`; its ID belongs only to the isolated preview. Deployment ZIP includes source, assets embedded in HTML, compiled Worker, tests and manifest. Do not copy the preview ID over another Site. No D1 binding is required for the preview. `drizzle/` preserves the original request schema for reference; do not activate it without a reviewed data policy and production workflow.

`internal/` contains offline, synthetic test models and communication templates. These are not public routes, connected integrations, or operational guarantees. Private draft agreements and legal review documents are delivered separately and are deliberately absent from public source and deployment routes.

The original website source is preserved on `original-before-2026-11-28-revision`. Complete original compiled files are also in the separately supplied original backup ZIP.

## Launch blockers
Square Free merchant verification and manual invoice workflow; durable email-request delivery; approved agreement and acceptance storage; final privacy/retention policy; transactional email and newsletter delivery; sender postal address/unsubscribe; operational validation of Diagnostic Department; real integration and device/accessibility testing. Do not enable payment or promise these features from this preview.

## November 29 update — Formspree appointment requests
The booking form now submits directly to the owner-provided Formspree endpoint https://formspree.io/f/mljbkkpz. Earlier preview-only booking statements are superseded; the legacy Worker POST /book remains a non-delivering simulation and is not used by the browser. Verify the Formspree recipient, spam settings and actual inbox receipt before inviting customers. No online payment, automatic appointment confirmation or other preview feature has been activated. Review retention and privacy policy before commercial launch.
