import { useState, type FormEvent } from 'react';
import styles from '../Contact/Contact.module.css';
import { leadAttributionFields } from '../../../utils/leadAttribution';
import { measure } from '../../../utils/measurement';
import { retirementIncomeEvent } from '../../../data/seminars';

type Props = { standalone?: boolean; retirementIncome?: boolean };

export default function SeminarSignup({ standalone = false, retirementIncome = false }: Props) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === 'sending') return;
    const data = new FormData(event.currentTarget);
    if (data.get('bot-field')) return;
    setState('sending');
    try {
      if (['localhost', '127.0.0.1'].includes(location.hostname)) throw Error('Local preview');
      const body = new URLSearchParams();
      data.forEach((value, key) => body.append(key, String(value).trim()));
      for (const [key, value] of leadAttributionFields()) body.set(key, value);
      body.set('inquiryPage', window.location.pathname);
      const response = await fetch('/seminar-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw Error('Submission failed');
      setState('sent');
      measure('generate_lead');
    } catch {
      setState('error');
    }
  }

  const content = state === 'sent'
    ? <p role="status">{retirementIncome ? 'Thank you. We received your request for the January 27 virtual seminar. We’ll email the joining details after we confirm your place.' : 'Thank you. We have your interest and will email you about future seminars.'}</p>
    : <form name="seminar-interest" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={submit} className={styles.form} aria-label={retirementIncome ? 'Request a place at the virtual seminar' : 'Seminar notification signup'}>
        <input type="hidden" name="form-name" value="seminar-interest" />
        <input type="hidden" name="leadSourcePath" />
        <input type="hidden" name="inquiryPage" />
        <input type="hidden" name="utmSource" />
        <input type="hidden" name="utmMedium" />
        <input type="hidden" name="utmCampaign" />
        {retirementIncome && <><input type="hidden" name="eventDate" value="2027-01-27" /><input type="hidden" name="eventTime" value={retirementIncomeEvent.time} /><input type="hidden" name="eventFormat" value={retirementIncomeEvent.format} /></>}
        <input name="bot-field" className={styles.honeypot} tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <label className={styles.label}>Full name<input className={styles.input} name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" /></label>
        <label className={styles.label}>Email address<input className={styles.input} name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label className={styles.label}>Phone number (optional)<input className={styles.input} name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
        {retirementIncome
          ? <input type="hidden" name="topic" value={retirementIncomeEvent.topic} />
          : <label className={styles.label}>Topic of interest<select className={styles.input} name="topic"><option>All upcoming seminars</option><option>Federal retirement and TSP</option><option>Retirement income and annuities</option><option>Estate planning and trusts</option><option>Life insurance</option></select></label>}
        <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', lineHeight: 1.6 }}><input type="checkbox" name="consent" value="Yes - email me seminar details" required style={{ marginTop: 6 }} /><span>{retirementIncome ? 'I agree to receive email about this seminar from Broussard Financial Services.' : 'I agree to receive seminar updates by email from Broussard Financial Services.'} I can ask to stop at any time by contacting info@broussardfinancialservices.com.</span></label>
        <p style={{ fontSize: 13 }}>Your information is used to follow up on your seminar request. No financial details are needed. This does not sign you up for text messages.</p>
        {state === 'error' && <p role="alert">We couldn’t save your request. Please try the hosted website or call (619) 581-0010.</p>}
        <button type="submit" className={styles.submitBtn} disabled={state === 'sending'}>{state === 'sending' ? 'Saving…' : retirementIncome ? 'Request my place' : 'Notify me about future seminars'}</button>
      </form>;

  return standalone
    ? <section id="seminar-signup" className="seminar-signup-open" aria-labelledby="seminar-signup-heading"><h2 id="seminar-signup-heading">Request your place</h2><p>Leave your name and email for the January 27 virtual seminar. We’ll send joining details after confirming your request.</p>{content}</section>
    : <details id="seminar-signup" style={{ marginTop: 24, textAlign: 'left' }}><summary style={{ cursor: 'pointer', fontWeight: 600, padding: '14px 0' }}>Get notified about upcoming seminars</summary>{content}</details>;
}
