import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {join,resolve} from 'node:path';
// Static read-only check of the published GitHub Pages release. No network requests,
// form submissions, paid booking, customer data, Gmail, or Calendar writes.
const dir=resolve(process.argv[2]||'release-source');
const f=n=>readFileSync(join(dir,n),'utf8');
const home=f('index.html'),book=f('book.html'),q=f('questionnaire.html'),privacy=f('privacy.html');
assert.equal(f('CNAME').trim(),'aitowork.co');
assert(existsSync(join(dir,'.nojekyll')));
assert.match(f('robots.txt'),/Disallow:\s*\//);
assert.match(home,/<meta name="robots" content="noindex,nofollow">/);
assert(!home.includes('Appointment requests only · No payment or appointment confirmation on this website.'),'Owner removed top notice');
assert(!home.includes('questionnaire.html'),'Onboarding is offered through confirmed-customer email, not homepage');
assert.match(book,/<form action="https:\/\/formspree\.io\/f\/mljbkkpz" method="post">/);
assert.match(book,/Submitting a request does not confirm an appointment or require payment/);
assert.match(book,/payload\?\.ok!==true/);
assert(!book.includes('mkjradzq'));
assert.match(q,/action="https:\/\/formspree\.io\/f\/mkjradzq"/);
assert.match(q,/name="submission_type" value="onboarding_preferences_only"/);
assert.match(q,/name="form_purpose" value="post_paid_booking_preferences_only"/);
assert.match(q,/<button class="send" type="submit">Submit my answers/);
assert.match(q,/data\?\.ok!==true/);
assert.match(q,/interests\.filter\(item=>item\.checked\)\.length>5/);
assert(!q.includes('mljbkkpz'));
assert.match(privacy,/Formspree processes and may store submissions/);
assert.match(privacy,/optional onboarding questionnaire/);
for(const page of [home,book,q,privacy]){
 assert.match(page,/<meta name="robots" content="noindex(?:,nofollow)?">/);
 assert.doesNotMatch(page,/<input[^>]+type="password"/i);
 assert.doesNotMatch(page,/<script[^>]+src=/i);
}
console.log('PASS release control: DNS, indexing, no surprise checkout, distinct request & onboarding routes, privacy, preserved homepage.');
console.log('PUBLIC URL LIMITATION: questionnaire URL is not token-protected; email invitation must remain gated by paid confirmed scheduling.');
console.log('SQUARE HOLD: no payment processing was tested; legal approval is also separate and intentionally on hold.');
