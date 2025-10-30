"use client";

import { FiShield, FiSettings, FiAward } from "react-icons/fi";

const items = [
  {
    title: "GUARANTEE",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    Icon: FiShield,
  },
  {
    title: "SERVICE",
    desc: "Nunc vulputate libero et velit interdum, ac aliquet odio.",
    Icon: FiSettings,
  },
  {
    title: "EXPERIENCE",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    Icon: FiAward,
  },
];

export default function WhyUsSection() {
  return (
    <section className="whyus-section">
      <div className="whyus-container">
        <h2 className="whyus-title">Why Us?</h2>
        <div className="whyus-grid">
          {items.map(({ title, desc, Icon }) => (
            <div key={title} className="whyus-card">
              <div className="whyus-icon"><Icon /></div>
              <h3 className="whyus-card-title">{title}</h3>
              <p className="whyus-card-desc">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
