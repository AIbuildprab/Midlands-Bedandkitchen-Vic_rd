import { QuoteForm } from "./QuoteForm";

const areas = [
  "West Bromwich",
  "Birmingham",
  "Dudley",
  "Walsall",
  "Wolverhampton",
  "Solihull",
];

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
              <a href="tel:+447312094979">073 1209 4979</a>
              <br />
              <a href="tel:+447577443300">075 7744 3300</a>
            </p>
            <p>
              <strong>Hours</strong>
              <br />
              Mon–Sat, by appointment
            </p>
            <p>
              <strong>Registered office</strong>
              <br />
              149 Spon Lane, West Bromwich,
              <br />
              Birmingham, B70 6AS
            </p>
            <p>
              <strong>Areas we cover</strong>
            </p>
            <div className="areas">
              {areas.map((area) => (
                <span key={area} className="area-tag">
                  {area}
                </span>
              ))}
            </div>
            <iframe
              className="map-embed"
              title="Midlands Bedrooms and Kitchens — 149 Spon Lane, West Bromwich, B70 6AS"
              src="https://www.google.com/maps?q=149+Spon+Lane,+West+Bromwich,+B70+6AS&output=embed"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
        <div>
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
