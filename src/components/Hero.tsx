import Image from "next/image";
import { PHONE_DISPLAY, PHONE_E164 } from "@/lib/site-contact";

export function Hero() {
  return (
    <section className="hero hero-split">
      <div className="hero-copy">
        <span className="hero-badge">
          Leicester · Fitted furniture specialists
        </span>
        <h1>
          Bespoke fitted kitchens and bedrooms, made to measure and
          professionally installed.
        </h1>
        <p>
          Midlands Bedrooms and Kitchens designs, manufactures, and installs
          custom kitchen and bedroom furniture from our Leicester workshop.
          Precise joinery, quality materials, and a finish built around your
          home.
        </p>
        <div className="cta-row">
          <a className="cta" href="#contact">
            Request a free quote
          </a>
          <a className="cta-secondary" href="#gallery">
            View recent work
          </a>
        </div>
        <p className="hero-phone">
          or call <a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a>
        </p>
      </div>
      <div className="photo bracketed">
        <Image
          src="/images/gmaps/kitchen-navy-handleless-island.jpg"
          alt="Handleless navy fitted kitchen with oak-top island, fitted by Midlands Bedrooms and Kitchens"
          fill
          priority
          sizes="(max-width: 860px) 100vw, 50vw"
          style={{ objectFit: "cover" }}
        />
        <span className="bl" />
        <span className="br" />
      </div>
    </section>
  );
}
