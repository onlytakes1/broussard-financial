import fs from 'node:fs';
import assert from 'node:assert/strict';
const routes=['/','/team','/book','/retirement-income-seminar','/planning-tools','/know-your-paycheck','/cd-replacement','/federal-planning','/federal-resources','/military-retirement','/tax-planning','/medicare-irmaa','/estate-planning-checklist','/annuity-education','/learning-library','/guides/retirement-paycheck','/guides/retirement-rollover-options',...['financial-planning','tax-planning','trust-reviews','annuities','life-insurance','real-estate','retirement-income','federal-retirement','tsp-planning'].map(s=>'/services/'+s)];
for(const route of routes){
 const html=fs.readFileSync('dist'+(route==='/'?'/index.html':route+'/index.html'),'utf8');
 assert.equal((html.match(/<h1[ >]/g)||[]).length,1,route);
 assert.equal((html.match(/<title>/g)||[]).length,1,route);
 assert.equal((html.match(/rel="canonical"/g)||[]).length,1,route);
 assert(!html.includes('Suite 100'),route);
 assert(!/<a\b[^>]*href="https:\/\/calendly\.com\//i.test(html),route+' links directly to Calendly');
 for(const match of html.matchAll(/(?:src|href)="(\/[^"#?]*)/g)){
  const target=match[1];
  if(target==='/'||routes.includes(target))continue;
  assert(fs.existsSync('dist'+target),route+' missing '+target);
 }
 for(const match of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) JSON.parse(match[1]);
}
assert(fs.readFileSync('dist/404.html','utf8').includes('noindex'));
const financialPlanningHtml=fs.readFileSync('dist/services/financial-planning/index.html','utf8');
assert(financialPlanningHtml.includes('<title>Financial Planning for Retirement in San Diego | Broussard Financial Services</title>'),'financial planning search title must identify the service and location');
assert(financialPlanningHtml.includes('<h1>Financial planning for your retirement</h1>'),'financial planning page must have a visitor-focused heading');
assert(financialPlanningHtml.includes('1420 Kettner Blvd, Suite 321'),'local planning page must identify the actual office');
assert(financialPlanningHtml.includes('You do not need to be a federal employee to work with us.'),'financial planning page must welcome non-federal visitors');
const homeHtml=fs.readFileSync('dist/index.html','utf8');
assert(homeHtml.includes('href="/services/financial-planning"'),'homepage must link to financial planning page');
assert(homeHtml.includes('Request your free consultation')&&homeHtml.includes('<summary>Send a general message'),'homepage must lead with appointment requests and offer messaging second');
assert(homeHtml.includes('Start with retirement income questions that apply across careers.')&&homeHtml.includes('href="/guides/retirement-paycheck"'),'homepage must lead visitors to general retirement resources');
assert(fs.readFileSync('dist/sitemap.xml','utf8').includes('/services/financial-planning'),'sitemap must include financial planning page');
const formSkeleton=fs.readFileSync('dist/__forms.html','utf8');
assert(formSkeleton.includes('name="contact"')&&formSkeleton.includes('data-netlify="true"'),'contact form must be detectable by Netlify');
const bookingHtml=fs.readFileSync('dist/book/index.html','utf8');
assert(bookingHtml.includes('Consultation request form')&&bookingHtml.includes('No appointment is booked until we confirm it.'),'booking page must clearly present a request, not a confirmed slot');
assert(!bookingHtml.includes('calendly.com'),'booking page still embeds Calendly availability');
const seminarHtml=fs.readFileSync('dist/retirement-income-seminar/index.html','utf8');
assert(seminarHtml.includes('Rene Broussard')&&seminarHtml.includes('Wednesday, January 27, 2027')&&seminarHtml.includes('12:00 p.m. Pacific'),'seminar presenter, date and time must be clear');
assert(seminarHtml.includes('name="seminar-interest"')&&seminarHtml.includes('name="eventDate" value="2027-01-27"')&&seminarHtml.includes('name="eventFormat" value="Virtual"'),'seminar request form must identify the virtual event');
assert(seminarHtml.includes('Request my place')&&seminarHtml.includes('joining details after confirming your request'),'seminar request must explain the confirmation step');
assert(seminarHtml.includes('all career backgrounds welcome')&&seminarHtml.includes('401(k), 403(b), TSP'),'seminar must explicitly welcome non-federal attendees');
const seminarSkeleton=fs.readFileSync('dist/seminar-form.html','utf8');
assert(['eventDate','eventTime','eventFormat'].every(name=>seminarSkeleton.includes(`name="${name}"`)),'Netlify seminar form must detect the event fields');
const paycheckHtml=fs.readFileSync('dist/guides/retirement-paycheck/index.html','utf8');
const rolloverHtml=fs.readFileSync('dist/guides/retirement-rollover-options/index.html','utf8');
assert(paycheckHtml.includes('How will your savings become a monthly paycheck?')&&paycheckHtml.includes('www.ssa.gov/prepare/get-benefits-estimate'),'retirement paycheck guide must explain the income gap and cite SSA');
assert(rolloverHtml.includes('Before a rollover, compare what you keep and what you gain.')&&rolloverHtml.includes('www.irs.gov/retirement-plans'),'rollover guide must compare options and cite IRS');
assert(fs.readFileSync('dist/sitemap.xml','utf8').includes('/guides/retirement-paycheck')&&fs.readFileSync('dist/sitemap.xml','utf8').includes('/guides/retirement-rollover-options'),'sitemap must include new guides');
console.log(`${routes.length} prerendered pages checked: headings, titles, canonicals, local links/assets, address and JSON-LD; 404 noindex checked.`);
