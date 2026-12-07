import { CheckCircleIcon, InfoIcon, RefundIcon } from '../ui/Icons.jsx';
import { REFUND } from '../../data/site.js';
import './refund.css';

// Same policy wording as the original site, laid out as two cards.
const REFUND_IF = [
  'You cancel your ride at least 24 HRS before the scheduled pickup time.',
  'If a driver fails to arrive or cancels the ride on their end.',
];
const NOTES = [
  'Refunds are processed immediately but may take 3 to 5 business days to appear on your bank statement.',
  'If you experience any vehicle issues or safety concerns during your journey, please contact our support team within 1 hour for a partial or full fare review.',
];

export default function RefundPolicy() {
  return (
    <section className="sec sec--cream refund" id="refund-policy">
      <div className="container">
        <div className="sec-head reveal">
          <span className="sec-eyebrow">{REFUND.title}</span>
          <h2 className="sec-title">Our taxi service provides a <span className="refund__hl">100% refund</span> if:</h2>
        </div>
        <div className="refund__grid">
          <div className="refund-card card reveal">
            <div className="refund-card__head">
              <span className="icon-badge"><RefundIcon size={22} /></span>
              <h3>100% refund</h3>
            </div>
            <ol className="refund-card__list">
              {REFUND_IF.map((t) => (
                <li key={t}><CheckCircleIcon size={20} className="refund-card__check" /><span>{t}</span></li>
              ))}
            </ol>
          </div>
          <div className="refund-card refund-card--notes card reveal" data-delay="1">
            <div className="refund-card__head">
              <span className="icon-badge"><InfoIcon size={22} /></span>
              <h3>Important Notes:</h3>
            </div>
            <ul className="refund-card__list">
              {NOTES.map((t) => (
                <li key={t}><span className="refund-card__dot" aria-hidden="true" /><span>{t}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
