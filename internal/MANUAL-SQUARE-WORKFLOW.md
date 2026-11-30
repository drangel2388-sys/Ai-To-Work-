# Approved manual Square Free workflow

Owner confirmed Square readiness on November 30, 2026. Individual manual email invoices are the approved payment path. No website checkout or Square API is enabled; account/payout readiness and payment receipt have not been independently verified. Preserve agreement acceptance, applicable legal/launch clearance, and verified full payment before appointment confirmation. Earlier pending-account statements are historical.


Verification — November 29, 2026: GitHub Pages release ee51c3fb deployed successfully. Browser audit 46293190002 verified public DNS (GitHub Pages addresses), HTTPS HTTP 200, 25 page/viewport checks (320, 390, 768, 1024, 1440 px), and exactly one owner-authorized fictional live appointment form submission. Business Gmail receipt independently verified, authenticated Formspree notification (DKIM/SPF/DMARC pass); marked test, excluded from customer intake. No real customer or payment data used. These results establish the tested path, not ongoing uptime or all-device coverage. Questionnaire gate is offline only; no paid booking invitation backend connected. Development preflight 46293317457 passed.


## Current operational state — November 29, 2026

- Official public site: https://aitowork.co, GitHub Pages branch `website-preview`; `main` is development/Worker preview. Original backup remains untouched. Observed Pages deployments succeeded for 78104e01 and ee51c3fb; independent DNS/HTTPS/browser verification passed in the subsequent audit cited above.
- Appointment form posts to owner-approved Formspree. Browser confirmation requires successful HTTP and explicit provider `ok:true`; controlled live inbox delivery passed; broader abuse controls and retention remain to be reviewed. Legacy Worker POST /book and D1/outbox examples are offline only, not production infrastructure.
- Search indexing intentionally remains disabled by owner instruction. No payment on website. Square Free owner-confirmed ready; manual invoice only after applicable legal/launch clearance, agreement acceptance and compatibility/availability checks; full verified payment before confirmation.
- Questionnaire: development contains the revised three-section design, now disabled to fail closed. The offline invitation gate is prepared but needs a private live backend before activation; the release branch remains disabled. Shared public Formspree endpoint and a typed email are not access control. No customer records in public GitHub.
- Diagnostic Department: complimentary Muse project, approved for inclusion by the owner on November 29, 2026. The owner confirmed it is ready; repository tests cover synthetic diagnostic logic only and are not independent live Muse tests. Do not promise unattended monitoring or automatic repairs beyond supported capabilities.
- Latest explicit owner pricing approval (Nov 28): $250/90 minutes including two standard modules and two separate starter routines; $29/additional standard module, $99/second household member, $25/extra device, $29/custom routine, $75/30 minutes additional training. All additional charges require approval. Older $125 assistant, $99+ automation/organization, $75 integration/follow-up and $199+ advanced integration schedule remains historical; do not advertise or combine with current fixed add-ons without owner clarification. Diagnostic Department is complimentary, not a $49 premium module. AI subscription charges separate.

Historical implementation notes below remain for traceability; where inconsistent, the current operational state above controls.

This supersedes earlier Stripe/custom-checkout and automated-payment prototypes. No Square API, gateway, terminal or paid subscription is implemented or required for this revision. The owner has confirmed the Square account is ready. Independent verification is not available.

1. Receive a request at hello.aitowork@gmail.com; verify availability, compatibility, location and scope by email.
2. Propose the appointment. Obtain digital acceptance of reviewed agreement/cancellation terms; record version and acceptance timestamp.
3. After Square and launch requirements are cleared, manually create an individual invoice in Square for $250 plus only expressly approved add-ons. Require full payment. Disable deposits/partial payments, tipping requests and recurring billing. Check the account's actual options before sending.
4. Enter the real Square invoice reference and agreed amount in the private tracker. Never invent a link or invoice ID. Square sends the invoice and receipt; the prepared AI To Work invoice note supplements it.
5. Manually verify full payment in Square (not a customer's screenshot or browser redirect); record payment verification date. Then confirm the appointment.
6. AI To Work sends preparation instructions, optional questionnaire, 24-hour/two-hour reminders and follow-up scheduling. These are prepared templates, not connected automations.
7. Review cancellations and refund requests individually under approved law-compliant terms. Process approved refunds manually through Square. Record reference/status. No automatic refund or forfeiture.

Use booking-tracker.csv as a blank template. Actual customer records belong in private approved storage, NEVER this public GitHub repository. Do not record card numbers, CVV, bank credentials or verification codes. The status helpers in manual-invoice.mjs are an offline model, not a live database or admin app.

All 12 statuses are provided. Payment information and the exact approved Booking Guarantee are gated behind Square operational + launch clearance. Keep the existing shield-check card design; place its copy in booking information and invoice-related communications once cleared. Do not add a payment button. The earlier private card file is a design reference only and must not be published as an active checkout.

Before live email requests: connect an authorized mail service, database/outbox, rate limiting, retries and failure monitoring; approve retention/privacy; test owner and customer inbox delivery. The preview remains unable to send/store requests and never falsely acknowledges receipt.
