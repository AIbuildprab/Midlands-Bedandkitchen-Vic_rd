import { LogoWordmark } from "./LogoWordmark";
import { WhatsAppFloat } from "./WhatsAppFloat";
import {
  AURARUSH_PHONE_DISPLAY,
  AURARUSH_PHONE_E164,
  aurarushWhatsappUrl,
} from "@/lib/hold-contact";

const HOLD_WHATSAPP_MESSAGE =
  "Hi, I'm trying to reach Aurarush about the Midlands Bedrooms and Kitchens website.";

export function HoldPage() {
  const whatsappHref = aurarushWhatsappUrl(HOLD_WHATSAPP_MESSAGE);

  return (
    <main className="hold-page">
      <div className="hold-card">
        <div className="hold-logo">
          <LogoWordmark iconSize={64} priority />
        </div>
        <span className="eyebrow">Website on hold</span>
        <h1>We&apos;ll be back soon</h1>
        <p>
          This website is temporarily unavailable. Please contact Aurarush by
          WhatsApp for assistance.
        </p>
        <a
          className="cta hold-cta"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          Contact Aurarush on WhatsApp
        </a>
        <p className="hold-phone">
          or call{" "}
          <a href={`tel:${AURARUSH_PHONE_E164}`}>{AURARUSH_PHONE_DISPLAY}</a>
        </p>
      </div>
      <WhatsAppFloat href={whatsappHref} />
    </main>
  );
}
