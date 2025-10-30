"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { FaInstagram, FaTwitter, FaFacebookF } from "react-icons/fa";
import { FiPhone, FiMail } from "react-icons/fi";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${isScrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">
        {/* Top row: Socials + Contact (right), Hamburger for mobile */}
        <div className="navbar__top">
          <div className="navbar__left">
            <a className="icon-btn" aria-label="Instagram" href="#" title="Instagram">
              <FaInstagram />
            </a>
            <a className="icon-btn" aria-label="Twitter" href="#" title="Twitter">
              <FaTwitter />
            </a>
            <a className="icon-btn" aria-label="Facebook" href="#" title="Facebook">
              <FaFacebookF />
            </a>
          </div>

          <div className="navbar__right">
            <a className="contact-item" href="tel:+1324445623" title="Call us">
              <FiPhone style={{ marginRight: 6 }} />
              +1 324 445 623
            </a>
            <span className="divider" />
            <a className="contact-item" href="mailto:contact@gltravels.com" title="Email us">
              <FiMail style={{ marginRight: 6 }} />
              contact@gltravels.com
            </a>
          </div>

          <button
            className={`hamburger ${isMenuOpen ? "is-active" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Bottom row: Centered navigation links */}
        <nav className={`navbar__bottom ${isMenuOpen ? "is-open" : ""}`} aria-label="Primary">
          <Link className="nav-link" href="/">Home</Link>
          <Link className="nav-link" href="#packages">Packages</Link>
          <Link className="nav-link" href="#tours">Tours</Link>
          <Link className="nav-link" href="#about">About Us</Link>
          <Link className="nav-link" href="#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}


