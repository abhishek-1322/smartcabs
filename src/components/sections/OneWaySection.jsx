import EnquiryForm from '../forms/EnquiryForm.jsx';
import { ONE_WAY } from '../../data/site.js';
import './booking.css';

export default function OneWaySection() {
  return (
    <section className="section section--white booking booking--oneway" id="one-way">
      <div className="container">
        <h2 className="t-heading-xl booking__title">{ONE_WAY.heading}</h2>
        <div className="booking__oneway-grid">
          <div className="booking__oneway-cell">
            <h4 className="t-heading-md booking__intro-heading">{ONE_WAY.introHeading}</h4>
            <div className="t-body booking__intro-text"><p>{ONE_WAY.introText}</p></div>
          </div>
          <div className="booking__oneway-cell">
            <div className="booking__form-wrap">
              <EnquiryForm formId="one-way" layout="columns" titleAlign="center" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
