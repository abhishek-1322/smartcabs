import { CALL_NOW, WHATSAPP_FLOAT } from '../../data/site.js';
import { PhoneIcon, WhatsAppIcon } from '../ui/Icons.jsx';
import './floating.css';

// Floating WhatsApp button (bottom right, above the chat bubble) and a "Call Now" pill (bottom left).
export default function FloatingActions() {
  return (
    <>
      <a
        className="float-wa"
        href={WHATSAPP_FLOAT.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={WHATSAPP_FLOAT.label}
      >
        <WhatsAppIcon size={30} strokeWidth="1.8" />
        <span className="float-wa__tip">{WHATSAPP_FLOAT.label}</span>
      </a>
      <a className="float-call" href={CALL_NOW.href} aria-label={`${CALL_NOW.label} ${CALL_NOW.number}`}>
        <span className="float-call__icon"><PhoneIcon size={20} /></span>
        <span className="float-call__text">
          <strong>{CALL_NOW.label}</strong>
          <small>{CALL_NOW.number}</small>
          <small>{CALL_NOW.secondaryNumber}</small>
        </span>
      </a>
    </>
  );
}
