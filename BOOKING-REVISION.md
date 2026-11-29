# Email-coordinated booking revision — November 28, 2026

## Completed
Existing request page updated without changing CSS, photography or page layout. Ten customer fields, native mobile date picker, four Pacific time windows, optional phone/notes, and public/in-home meeting choices. No public availability feed, time-slot count, artificial scarcity or immediate checkout. Homepage FAQ now describes email coordination, agreement acceptance and a later secure payment link. Approved Booking Guarantee remains in its prior private review artifact for later payment-stage use.

Button: Request an appointment. Required production success copy is implemented behind an explicit server `accepted:true` response. The compiled preview always returns `accepted:false, preview:true` and says the request has NOT been submitted. It has no email credentials, delivery adapter or database binding; no personal data is stored. Existing noindex/privacy safeguards remain.

Server validates field lengths, formats, allowed options, impossible/past dates using America/Los_Angeles, same-origin submission and body-size limits. Honeypot and minimum/maximum form age provide basic spam checks. These checks alone do not stop determined bots; production must connect rate limiting and abuse monitoring before enabling requests. Buttons prevent repeated in-flight/completed submission. Editing allows another preview test.

## Prepared integration code (not active)
`internal/email-request-service.mjs` prepares separate owner and customer messages, a durable acceptance gate, rate-limiter dependency, transactional D1 repository and provider-idempotent dispatch contract. Owner subject is exactly `New Appointment Request — [Customer Name] — [Preferred Date]`, addressed to hello.aitowork@gmail.com, with all customer fields in plain text. Customer acknowledgment uses the approved wording.

`drizzle/0001_email_requests.sql` defines request records, submission tokens and two outbox messages per request. Transactional writes prevent a successful acknowledgment unless storage is committed. Repeated identical requests—including different form tokens—reuse the same payload fingerprint. Changed data with an already accepted token is rejected. Fingerprints remain deduplicated for the life of the stored request; approve retention/re-request policy before launch.

Production must supply a durable rate limiter, authorized email adapter, outbox worker with atomic leases/retries/backoff, failed-delivery monitoring, cleanup and provider idempotency. Sender authentication must support the chosen business mailbox; never put credentials in HTML or source. A chat Gmail connection is not a website mail service. No provider was selected or purchased, no account was created, and no real emails were sent.

The production service is deliberately NOT imported by the deployed preview Worker. Do not remove the preview guard until delivery, storage, privacy and abuse controls are ready and tested.

## Tests
31 automated tests passed, including real SQLite execution of duplicate suppression, atomic rollback on failed outbox writes, and conflicting-token protection. Existing pricing/Health Department and workflow tests still pass. Fictional browser form submission verified explicit not-submitted messaging and disabled repeat button. Optional phone and notes were blank in the browser test.

## Remaining launch requirements
- Authorized email delivery for owner requests and customer acknowledgments; actual inbox receipt/bounce/retry testing.
- Durable production database, applied migration, rate limiting, outbox worker, monitored failures and approved retention/deletion rules.
- Reviewed service agreement/cancellation terms and server-recorded digital acknowledgment.
- Square Free selected: owner account verification still required. Use manually emailed individual Square invoices after agreement acceptance. No custom gateway/API or checkout. Full payment before confirmation; no deposit, partial payment, recurring billing or automatic gratuity request.
- Confirmed appointment storage for receipt, preparation/questionnaire delivery and reminders at 24 hours and two hours; cancel/reschedule handling and Pacific DST verification.
- Earlier legal/privacy and operational Health Department launch requirements remain unchanged. No services or subscriptions purchased.

D1 transaction reference: https://developers.cloudflare.com/d1/worker-api/d1-database/

## Square decision incorporated
See internal/MANUAL-SQUARE-WORKFLOW.md, internal/manual-invoice.mjs and blank internal/booking-tracker.csv. Three invoice/payment/appointment templates and all 12 statuses prepared. No Square account connection or purchase made. Prior automated payment model removed. Secure claims remain unpublished.

## November 29 update — Formspree appointment requests
The booking form now submits directly to the owner-provided Formspree endpoint https://formspree.io/f/mljbkkpz. Earlier preview-only booking statements are superseded; the legacy Worker POST /book remains a non-delivering simulation and is not used by the browser. Verify the Formspree recipient, spam settings and actual inbox receipt before inviting customers. No online payment, automatic appointment confirmation or other preview feature has been activated. Review retention and privacy policy before commercial launch.
