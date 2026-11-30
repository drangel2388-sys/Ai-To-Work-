# AI To Work — isolated revision preview

Owner confirmed Square readiness on November 30, 2026. Individual manual email invoices are the approved payment path. No website checkout or Square API is enabled; account/payout readiness and payment receipt have not been independently verified. Preserve agreement acceptance, applicable legal/launch clearance, and verified full payment before appointment confirmation. Earlier pending-account statements are historical.


Verification — November 29, 2026: GitHub Pages release ee51c3fb deployed successfully. Browser audit 46293190002 verified public DNS (GitHub Pages addresses), HTTPS HTTP 200, 25 page/viewport checks (320, 390, 768, 1024, 1440 px), and exactly one owner-authorized fictional live appointment form submission. Business Gmail receipt independently verified, authenticated Formspree notification (DKIM/SPF/DMARC pass); marked test, excluded from customer intake. No real customer or payment data used. These results establish the tested path, not ongoing uptime or all-device coverage. Questionnaire gate is offline only; no paid booking invitation backend connected. Development preflight 46293317457 passed.


## Current operational state — November 29, 2026

- Official public site: https://aitowork.co, GitHub Pages branch `website-preview`; `main` is development/Worker preview. Original backup remains untouched. Observed Pages deployments succeeded for 78104e01 and ee51c3fb; independent DNS/HTTPS/browser verification passed in the subsequent audit cited above.
- Appointment form posts to owner-approved Formspree. Browser confirmation requires successful HTTP and explicit provider `ok:true`; controlled live inbox delivery passed; broader abuse controls and retention remain to be reviewed. Legacy Worker POST /book and D1/outbox examples are offline only, not production infrastructure.
- Search indexing intentionally remains disabled by owner instruction. No payment on website. Square Free owner-confirmed ready; manual invoice only after applicable legal/launch clearance, agreement acceptance and compatibility/availability checks; full verified payment before confirmation.
- Questionnaire: development contains revised three-section design, now disabled to fail closed; release branch still has a disabled preview. The internal questionnaire gate contract and tests prepare eligibility/one-time invitations without a deployed backend. Do not send its link until a separate verified intake path enforces paid/confirmed appointment eligibility and privacy/retention and receipt tests are complete. Shared public Formspree endpoint and a typed email are not access control. No customer records in public GitHub.
- Diagnostic Department: complimentary Muse project, approved for inclusion by the owner on November 29, 2026. The owner confirmed it is ready; repository tests cover synthetic diagnostic logic only and are not independent live Muse tests. Do not promise unattended monitoring or automatic repairs beyond supported capabilities.
- Latest explicit owner pricing approval (Nov 28): $250/90 minutes including two standard modules and two separate starter routines; $29/additional standard module, $99/second household member, $25/extra device, $29/custom routine, $75/30 minutes additional training. All additional charges require approval. Older $125 assistant, $99+ automation/organization, $75 integration/follow-up and $199+ advanced integration schedule remains historical; do not advertise or combine with current fixed add-ons without owner clarification. Diagnostic Department is complimentary, not a $49 premium module. AI subscription charges separate.

Historical implementation notes below remain for traceability; where inconsistent, the current operational state above controls.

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
Square Free merchant verification and manual invoice workflow; durable email-request delivery; approved agreement and acceptance storage; final privacy/retention policy; transactional email and newsletter delivery; sender postal address/unsubscribe; real integration and device/accessibility testing. Do not enable payment or promise these features from this preview.

## November 29 update — Formspree appointment requests
The booking form now submits directly to the owner-provided Formspree endpoint https://formspree.io/f/mljbkkpz. Earlier preview-only booking statements are superseded; the legacy Worker POST /book remains a non-delivering simulation and is not used by the browser. Verify the Formspree recipient, spam settings and actual inbox receipt before inviting customers. No online payment, automatic appointment confirmation or other preview feature has been activated. Review retention and privacy policy before commercial launch.
