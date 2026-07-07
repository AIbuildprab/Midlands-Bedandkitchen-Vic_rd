import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/gallery-data";
import { PHONE_DISPLAY, PHONE_E164 } from "@/lib/site-contact";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.57 1 1 0 0 1-.25 1.02Z" />
    </svg>
  );
}

export function MobileCtaBar() {
  return (
    <div className="mobile-cta-bar">
      <a className="mcb-call" href={`tel:${PHONE_E164}`}>
        <span className="mcb-icon-wrap" aria-hidden="true">
          <PhoneIcon />
        </span>
        <span className="mcb-text">
          <span className="mcb-label">Call</span>
          <span className="mcb-detail">{PHONE_DISPLAY}</span>
        </span>
      </a>
      <a
        className="mcb-whatsapp"
        href={whatsappUrl("Hi, I'd like a quote for a fitted kitchen or bedroom.")}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="mcb-icon-wrap" aria-hidden="true">
          <WhatsAppIcon />
        </span>
        <span className="mcb-text">
          <span className="mcb-label">WhatsApp</span>
          <span className="mcb-detail">Quick quote</span>
        </span>
      </a>
    </div>
  );
}
