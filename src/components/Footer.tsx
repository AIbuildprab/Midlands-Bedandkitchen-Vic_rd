import Link from "next/link";
import { ADDRESS_LINE, HOURS_SHORT, MAP_URL, PHONE_DISPLAY, PHONE_E164 } from "@/lib/site-contact";
import { LogoWordmark } from "./LogoWordmark";

export function Footer() {
  return (
    <footer>
      <Link className="footer-brand logo" href="/" aria-label="Midlands Bedrooms and Kitchens">
        <LogoWordmark iconSize={64} />
      </Link>
      <div>
        Bespoke fitted kitchens, bedrooms, and joinery — made to measure and
        professionally installed.
      </div>
      <div className="links">
        <a href="#wardrobes">Fitted bedrooms</a>
        <a href="#kitchens">Fitted kitchens</a>
        <a href="#finishes">Finishes</a>
        <a href="#gallery">Gallery</a>
        <a href="#contact">Contact</a>
      </div>
      <div>
        <a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a>
      </div>
      <div style={{ marginTop: "12px", opacity: 0.7 }}>
        <a href={MAP_URL} target="_blank" rel="noopener noreferrer">
          {ADDRESS_LINE}
        </a>{" "}
        · {HOURS_SHORT} · © 2026
      </div>
    </footer>
  );
}
