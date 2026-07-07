import { QuoteForm } from "./QuoteForm";
import {
  ADDRESS_LINE,
  MAP_EMBED_URL,
  MAP_URL,
  PHONE_DISPLAY,
  PHONE_E164,
} from "@/lib/site-contact";

export function Contact() {
  return (
    <section id="contact">
      <div className="contact-wrap">
        <div>
          <div className="eyebrow">Get in touch</div>
          <h2>Request a free quote or consultation</h2>
          <p>
            Tell us a bit about your kitchen, bedroom, or joinery project and
            we&apos;ll get back to you — usually same day via WhatsApp or phone.
          </p>
          <div className="contact-details">
            <p>
              <strong>Phone</strong>
              <br />
              <a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a>
            </p>
            <p>
              <strong>Hours</strong>
              <br />
              Mon–Fri: 8 am – 5 pm
              <br />
              Sat–Sun: Closed
            </p>
            <p>
              <strong>Address</strong>
              <br />
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ADDRESS_LINE}
              </a>
            </p>
            <iframe
              className="map-embed"
              title={`Midlands Bedrooms and Kitchens — ${ADDRESS_LINE}`}
              src={MAP_EMBED_URL}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
        <div className="contact-form-panel">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
