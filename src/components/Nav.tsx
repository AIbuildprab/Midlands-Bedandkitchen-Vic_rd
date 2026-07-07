"use client";

import { useState } from "react";
import { LogoWordmark } from "./LogoWordmark";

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

  return (
    <>
      <nav className="stuck">
        <a className="logo" href="/" aria-label="Midlands Bedrooms and Kitchens">
          <LogoWordmark priority />
        </a>
        <ul>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <a className="btn" href="#contact">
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
      <div className={`mobile-menu${menuOpen ? " open" : ""}`} id="mobileMenu">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a className="btn" href="#contact" onClick={closeMenu}>
          WhatsApp / Call
        </a>
      </div>
    </>
  );
}
