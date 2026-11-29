# Approved manual Square Free workflow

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
