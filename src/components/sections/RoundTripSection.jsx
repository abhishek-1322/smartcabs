import EnquiryForm from '../forms/EnquiryForm.jsx';
import { ROUND_TRIP } from '../../data/site.js';
import './booking.css';

export default function RoundTripSection() {
  return (
    <section className="section section--primary booking booking--roundtrip" id="round-trip">
      <div className="container">
        <h2 className="t-heading-xl booking__title">{ROUND_TRIP.heading}</h2>
        <div className="grid booking__rt-grid">
          <div className="cell booking__rt-cell">
            <h4 className="t-heading-md booking__intro-heading">{ROUND_TRIP.introHeading}</h4>
            <div className="t-body booking__intro-text"><p>{ROUND_TRIP.introText}</p></div>
          </div>
          <div className="cell booking__rt-cell">
            <EnquiryForm formId="round-trip" layout="stacked" theme="primary" />
          </div>
        </div>
      </div>
    </section>
  );
}
