import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import ConsultationCTA from '../components/ui/ConsultationCTA';
import NotFound from './NotFound';
import './RetirementGuides.css';

const base = 'https://www.broussardfinancialservices.com/guides/';

function Sources({ items }: { items: { label: string; url: string }[] }) {
  return <section className="guide-sources" aria-labelledby="guide-sources-heading">
    <h2 id="guide-sources-heading">Sources and next steps</h2>
    <p>Reviewed December 2026. These official resources explain the rules and questions behind this guide:</p>
    <ul>{items.map(item => <li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer">{item.label} ↗</a></li>)}</ul>
  </section>;
}

function PaycheckGuide() {
  return <article className="retirement-guide">
    <Helmet>
      <title>How to Build a Retirement Paycheck | Broussard Financial Services</title>
      <meta name="description" content="A plain-language way to compare monthly retirement expenses with Social Security, pensions, and savings withdrawals. See an example and prepare for an income review." />
      <link rel="canonical" href={`${base}retirement-paycheck`} />
    </Helmet>
    <header className="guide-hero">
      <span className="guide-kicker">Retirement income · A practical guide</span>
      <h1>How will your savings become a monthly paycheck?</h1>
      <p>Start with the bills that arrive every month, then place each expected income source beside them. The remaining amount is the job your savings may need to do. That is a more useful starting point than choosing a product first.</p>
      <p className="guide-byline">Broussard Financial Services · San Diego office, serving clients nationwide · Reviewed December 2026</p>
    </header>

    <section className="guide-section" aria-labelledby="paycheck-steps">
      <h2 id="paycheck-steps">Three numbers to put on one page</h2>
      <div className="guide-flow" aria-label="Compare essential spending, expected income, and the amount savings may need to supply">
        <div><small>01 · What you need</small><strong>Essential monthly spending</strong><p>Housing, food, insurance, utilities, health costs, and other bills you expect to pay regardless of market conditions.</p></div>
        <div><small>02 · What already arrives</small><strong>Expected monthly income</strong><p>List Social Security, pensions, and any other income separately. Write down when each begins and whether the amount can change.</p></div>
        <div><small>03 · What remains</small><strong>Potential savings gap</strong><p>The difference is a starting estimate for withdrawals or another income source. Recheck it after taxes and changing expenses.</p></div>
      </div>
      <div className="guide-example"><span>Illustrative example</span><p>A household expects <strong>$6,000</strong> in essential monthly expenses, <strong>$2,700</strong> from Social Security, and <strong>$1,700</strong> from a pension. The initial gap is <strong>$1,600 a month</strong>. This simple subtraction does not account for taxes, inflation, health costs, or a survivor’s income.</p></div>
    </section>

    <section className="guide-section" aria-labelledby="paycheck-review">
      <h2 id="paycheck-review">What a useful review asks next</h2>
      <ol className="guide-questions">
        <li><strong>When does each source begin?</strong> A pension and Social Security may start at different times. Plan for the months between them.</li>
        <li><strong>Which expenses can change?</strong> Separate required bills from travel, gifts, and other flexible spending.</li>
        <li><strong>How much cash must remain accessible?</strong> Unexpected needs can make a plan with little liquidity uncomfortable.</li>
        <li><strong>What happens to a survivor?</strong> Income that supports two people today may change after one dies.</li>
        <li><strong>How would a weak market affect withdrawals?</strong> Test the plan before deciding how much risk to keep.</li>
      </ol>
      <p>An annuity may be worth comparing when the household wants contract-defined income for part of the gap. The payment, access to money, costs, and guarantees depend on the actual contract and issuing insurer. Keeping investments available for growth and liquidity may also be important.</p>
    </section>

    <section className="guide-action" aria-labelledby="paycheck-action">
      <div><span className="guide-kicker">A five-minute start</span><h2 id="paycheck-action">Write down your first estimate.</h2><p>Use your latest Social Security estimate, pension estimate if you have one, and a rough monthly spending number. Circle anything you need to verify. You can then try our <Link to="/planning-tools#gap">income gap tool</Link> or bring the page to a conversation.</p></div>
      <ConsultationCTA label="Talk through my retirement paycheck" />
    </section>
    <p className="guide-related">Also read: <Link to="/guides/retirement-rollover-options">How to compare a 401(k), TSP, IRA, and annuity before moving money →</Link></p>
    <Sources items={[{ label: 'Social Security Administration: Get a benefits estimate', url: 'https://www.ssa.gov/prepare/get-benefits-estimate' }, { label: 'Investor.gov: Annuities and their features', url: 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/annuities' }]} />
    <p className="guide-note">This guide is educational. A household’s actual income plan depends on verified statements, taxes, benefit elections, account rules, and product terms.</p>
  </article>;
}

function RolloverGuide() {
  return <article className="retirement-guide">
    <Helmet>
      <title>401(k) and TSP Rollover Options Before Retirement | Broussard Financial Services</title>
      <meta name="description" content="Compare keeping money in a 401(k) or TSP, moving some to an IRA, and considering annuity income. Review fees, access, taxes, and contract terms before a rollover." />
      <link rel="canonical" href={`${base}retirement-rollover-options`} />
    </Helmet>
    <header className="guide-hero">
      <span className="guide-kicker">Retirement accounts · A decision guide</span>
      <h1>Before a rollover, compare what you keep and what you gain.</h1>
      <p>Leaving a job or retiring does not mean you must move the entire account. The right conversation starts with your current plan’s costs, investment choices, withdrawal rules, and the income you need. Then compare any proposed IRA or annuity using the same questions.</p>
      <p className="guide-byline">Broussard Financial Services · San Diego office, serving clients nationwide · Reviewed December 2026</p>
    </header>

    <section className="guide-section" aria-labelledby="rollover-choices">
      <h2 id="rollover-choices">Three choices to examine</h2>
      <div className="guide-choice-grid">
        <div><span>01 · Keep it in the plan</span><h3>401(k) or TSP</h3><p>Review the plan’s available investments, fees, distribution options, and any features you would lose by leaving. Ask whether the plan lets a retired participant keep the account and make the withdrawals needed.</p><strong>Ask: What already works well here?</strong></div>
        <div><span>02 · Move an eligible amount</span><h3>IRA</h3><p>An IRA may offer different investments and advisory services. Compare its full costs and services with the current plan. Confirm the tax treatment and whether the receiving account can accept the proposed rollover.</p><strong>Ask: What am I paying for that I do not have now?</strong></div>
        <div><span>03 · Consider income for a portion</span><h3>Annuity</h3><p>A suitable annuity may provide contract-defined payments. Compare the actual illustration, insurer, income start date, charges, surrender period, and access to money. A contract can solve one income need while limiting flexibility elsewhere.</p><strong>Ask: Which specific income gap would this cover?</strong></div>
      </div>
      <p className="guide-note">These are comparison paths, not a recommendation to move money. A partial rollover may be possible for an eligible distribution, subject to plan and account rules.</p>
    </section>

    <section className="guide-section" aria-labelledby="rollover-checklist">
      <h2 id="rollover-checklist">Six questions to ask before signing</h2>
      <ol className="guide-questions">
        <li><strong>What are the all-in costs?</strong> Compare plan expenses with IRA advisory and investment costs and any annuity rider or surrender charges.</li>
        <li><strong>How much money will I need soon?</strong> Keep short-term spending and emergencies in mind before accepting restrictions on withdrawals.</li>
        <li><strong>What income does the proposal actually promise?</strong> Use a current, dated carrier illustration and read the contract conditions behind any payment.</li>
        <li><strong>What plan benefits change?</strong> Ask about investment choices, withdrawals, beneficiary rules, and any protections relevant to your situation.</li>
        <li><strong>How will the money move?</strong> The IRS says a direct rollover from a retirement plan to an eligible IRA or plan avoids withholding on the transferred amount. A check paid to you is treated differently.</li>
        <li><strong>How is the advisor paid?</strong> Ask what compensation or ongoing fees apply to each option, including the option to leave the money where it is.</li>
      </ol>
    </section>

    <section className="guide-action" aria-labelledby="rollover-action">
      <div><span className="guide-kicker">A practical next step</span><h2 id="rollover-action">Bring both sides of the comparison.</h2><p>Have your latest plan statement and fee information handy. If someone proposes an IRA or annuity, ask for its fee schedule, contract or illustration, and a written explanation of why the change fits your income needs.</p></div>
      <ConsultationCTA label="Review my rollover options" />
    </section>
    <p className="guide-related">Start with income needs: <Link to="/guides/retirement-paycheck">How to build a retirement paycheck →</Link>. Federal employees can also visit our <Link to="/federal-planning">FERS and TSP planning center</Link>.</p>
    <Sources items={[{ label: 'IRS: Rollovers of retirement plan and IRA distributions', url: 'https://www.irs.gov/retirement-plans/plan-participant-employee/rollovers-of-retirement-plan-and-ira-distributions' }, { label: 'U.S. Department of Labor: Questions to ask an investment advice provider', url: 'https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/faqs/choosing-the-right-person-to-give-you-investment-advice' }, { label: 'Investor.gov: Annuity costs, income, and surrender questions', url: 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/annuities' }]} />
    <p className="guide-note">This guide is educational. Eligibility, tax treatment, plan features, and annuity terms vary. Check the current documents and consult the appropriate tax or legal professional before acting.</p>
  </article>;
}

export default function RetirementGuides() {
  const { slug } = useParams();
  if (slug === 'retirement-paycheck') return <PaycheckGuide />;
  if (slug === 'retirement-rollover-options') return <RolloverGuide />;
  return <NotFound />;
}
