# AI To Work — Website Publishing Procedure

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

Approved flow: make a change, test in preview, obtain approval for significant changes, publish reviewed files, verify live site. Preserve the current visual design unless the owner asks for a redesign.

## Verified deployment architecture — November 29, 2026
- Official domain: https://aitowork.co.
- Live release branch: website-preview, which contains a CNAME file for aitowork.co.
- Hosting: GitHub Pages, successful automatic pages build and deployment on the website-preview branch on November 29.
- Development source: main; it is different from the live static release branch.
- Backup: original-before-2026-11-28-revision.
- Website-preview currently holds root index.html, book.html, modules.html, privacy.html, questionnaire.html, robots.txt, CNAME and .nojekyll.
- Latest live branch README says it is static review copy with booking forms disabled. Do not silently replace it with unverified booking or payment behavior.
- GitHub Pages deployment success is confirmed, but live DNS/HTTPS access and form delivery remain independently unverified from this environment.

## Safe deployment
1. Make requested modifications in a development branch. Do not change approved layout or pricing unless explicitly authorized.
2. Run npm run build, then npm test. GitHub Actions website-preflight checks source quality without deploying.
3. Compare only intended public static page changes. The development pages/home.html maps to release index.html; other pages map to corresponding root .html files.
4. Do not blindly copy the Worker preview, its hosting configuration or noindex flags to the release site. Preserve CNAME and existing GitHub Pages routing.
5. Obtain owner approval before changing design, public pricing, claims or customer/payment forms.
6. Publish the reviewed files into the website-preview branch. GitHub Pages automatically deploys from that branch.
7. Verify GitHub Actions deployment success, HTTPS and DNS, exact page changes, navigation and mobile layout. Test customer forms only in authorized controlled conditions; never invent success.
8. Roll back the release commit if the public site breaks; verify restore after successful Pages deployment.

## Customer onboarding rule
Send the optional questionnaire link only after agreement acceptance, verified full payment and confirmed appointment scheduling. It is never part of the booking request or payment form.

## Outstanding prerequisites
Current GitHub source is not automatically mirrored to website-preview. Keep the branch separation until the development source, static site, legal/payment gates and form delivery are reviewed. No production source files, hosting settings, payment or customer records are modified by this runbook.
