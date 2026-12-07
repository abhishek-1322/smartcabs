import { useEffect, useRef, useState } from 'react';
import EnquiryForm from '../forms/EnquiryForm.jsx';
import { ChatBubbleIcon, ChatCloseIcon } from '../ui/Icons.jsx';
import { CHAT, LOGO } from '../../data/site.js';
import './chat.css';

// Floating "Contact Us" messaging launcher. The live site embeds a third-party Re:amaze
// widget; this local version posts the same fields to /api/forms/message (see docs/AUDIT.md).
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    panelRef.current?.querySelector('input:not([type=hidden]):not([name=_app_id])')?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="chat">
      {open && (
        <div className="chat__panel" ref={panelRef} role="dialog" aria-label={CHAT.title}>
          <div className="chat__header">
            <img className="chat__avatar" src={LOGO.src} alt="" width="40" height="38" />
            <div>
              <p className="chat__title">{CHAT.title}</p>
              <p className="chat__subtitle">{CHAT.subtitle}</p>
            </div>
          </div>
          <div className="chat__body">
            <EnquiryForm formId="message" layout="contact" showTitle={false} />
          </div>
        </div>
      )}
      <button
        type="button"
        className={`chat__launcher${open ? ' is-open' : ''}`}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <ChatCloseIcon /> : <ChatBubbleIcon />}
      </button>
    </div>
  );
}
