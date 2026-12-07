import { LeafLeftIcon, LeafRightIcon } from '../ui/Icons.jsx';
import { PROMO_TEXT } from '../../data/site.js';

export default function PromoBanner() {
  return (
    <div className="promo-banner" role="banner">
      <div className="promo-banner__inner">
        <LeafLeftIcon className="promo-banner__leaf promo-banner__leaf--left" />
        <div className="promo-banner__text-wrap">
          <p className="promo-banner__text">{PROMO_TEXT}</p>
        </div>
        <LeafRightIcon className="promo-banner__leaf promo-banner__leaf--right" />
      </div>
    </div>
  );
}
