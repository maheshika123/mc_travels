"use client";

import { FaCompass } from "react-icons/fa";
import Link from "next/link";

export default function CTAAndFooter() {
  return (
    <section className="cta-footer-wrap">
      <div className="cta-strip">
        <h2 className="cta-title">Looking for an experience?</h2>
        <p className="cta-sub">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit dolor sit amet.
        </p>
        <Link href="#packages" className="cta-btn">VIEW PACKAGES</Link>
      </div>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="brand-icon"><FaCompass /></span>
            <span className="brand-name">MC Travels</span>
          </div>
          <nav className="footer-nav">
            <Link href="/">Home</Link>
            <Link href="#packages">Packages</Link>
            <Link href="#tours">Tours</Link>
            <Link href="#about">About Us</Link>
            <Link href="#contact">Contact</Link>
          </nav>
          <div className="footer-copy">Copyright ©2023 | M C Travels | All Rights Reserved.</div>
        </div>
      </footer>
    </section>
  );
}
