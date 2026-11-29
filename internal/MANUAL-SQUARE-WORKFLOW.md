# Approved manual Square Free workflow

## Current operational state — November 29, 2026

- Official public site: https://aitowork.co, GitHub Pages branch `website-preview`; `main` is development/Worker preview. Original backup remains untouched. Most recent observed Pages deployment succeeded for 78104e01; independent DNS/HTTPS/browser verification has not succeeded from the available environment.
- Appointment form posts to owner-approved Formspree. Browser confirmation requires successful HTTP and explicit provider `ok:true`; inbox delivery and abuse controls still require a controlled end-to-end test. Legacy Worker POST /book and D1/outbox examples are offline only, not production infrastructure.
- Search indexing intentionally remains disabled by owner instruction. No payment on website. Square Free manual invoice only after owner verification, legal/launch clearance, agreement acceptance and compatibility/availability checks; full verified payment before confirmation.
- Questionnaire: development contains revised three-section design and a candidate HTTPS Formspree form; release branch still has a disabled preview. Do not publish the candidate or send its link until a separate verified intake path enforces paid/confirmed appointment eligibility and privacy/retention and receipt tests are complete. Shared public Formspree endpoint and a typed email are not access control. No customer records in public GitHub.
- Diagnostic Department: complimentary planned inclusion, not operational. Synthetic checks only; require live assistant/platform evidence and owner clearance before removing pending wording.
- Latest explicit owner pricing approval (Nov 28): $250/90 minutes including two standard modules and two separate starter routines; $29/additional standard module, $99/second household member, $25/extra device, $29/custom routine, $75/30 minutes additional training. All additional charges require approval. Older $125 assistant, $99+ automation/organization, $75 integration/follow-up and $199+ advanced integration schedule remains historical; do not advertise or combine with current fixed add-ons without owner clarification. Diagnostic Department is complimentary, not a $49 premium module. AI subscription charges separate.

Historical implementation notes below remain for traceability; where inconsistent, the current operational state above controls.

This supersedes earlier Stripe/custom-checkout and automated-payment prototypes. No Square API, gateway, terminal or paid subscription is implemented or required for this revision. The owner will create and verify the Square account later.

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
