# AI To Work — Website Publishing Procedure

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
