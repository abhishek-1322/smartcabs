import { REFUND } from '../../data/site.js';
import './refund.css';

// Copy reproduced verbatim (including the empty paragraphs) from the live section.
export default function RefundPolicy() {
  return (
    <section className="section section--cream refund" id="refund-policy">
      <div className="container">
        <h2 className="t-section-label refund__title">{REFUND.title}</h2>
        <div className="refund__content rich-text">
          <p><strong>Our taxi service provides a 100% refund if :</strong></p>
          <p><br /></p>
          <ol>
            <li><strong>You cancel your ride at least 24 HRS before the scheduled pickup time.</strong>&nbsp;</li>
            <li>If a driver fails to arrive or cancels the ride on their end.&nbsp;</li>
          </ol>
          <p><br /></p>
          <p>Important Notes:</p>
          <ul>
            <li><strong>Refunds are processed immediately but may take 3 to 5 business days to appear on your bank statement.</strong></li>
            <li><strong>If you experience any vehicle issues or safety concerns during your journey, please contact our support team within 1 hour for a partial or full fare review.</strong></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
