"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { whatsappUrl } from "@/lib/gallery-data";
import { PHONE_E164 } from "@/lib/site-contact";
import { LogoWordmark } from "./LogoWordmark";
import { WhatsAppIcon } from "./WhatsAppIcon";

const navLinks = [
  { href: "#kitchens", label: "Fitted Kitchens" },
  { href: "#wardrobes", label: "Fitted Bedrooms" },
  { href: "#finishes", label: "Finishes" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.classList.remove("menu-open");
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className={`site-header${menuOpen ? " is-open" : ""}`}>
      <nav className="site-nav">
        <Link className="logo" href="/" aria-label="Midlands Bedrooms and Kitchens">
          <LogoWordmark priority />
        </Link>
        <ul className="desktop-nav">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <a className="btn desktop-cta" href="#contact">
          WhatsApp / Call
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobileMenu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {menuOpen ? (
        <button
          type="button"
          className="mobile-menu-backdrop"
          aria-label="Close menu"
          onClick={closeMenu}
        />
      ) : null}

      <div
        className={`mobile-menu${menuOpen ? " open" : ""}`}
        id="mobileMenu"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu-panel">
          <nav className="mobile-menu-links" aria-label="Mobile">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mobile-menu-actions">
            <a className="mobile-menu-call" href={`tel:${PHONE_E164}`} onClick={closeMenu}>
              Call us
            </a>
            <a
              className="mobile-menu-whatsapp"
              href={whatsappUrl("Hi, I'd like a quote for a fitted kitchen or bedroom.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              aria-label="WhatsApp us"
            >
              <WhatsAppIcon />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
