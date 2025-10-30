"use client";

import { FiArrowRight } from "react-icons/fi";

interface AdventureItem {
  title: string;
  img: string;
  desc: string;
}

const adventures: AdventureItem[] = [
  { title: "Canal Cruise", img: "/venice.png", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { title: "Sailing", img: "/san.png", desc: "Nunc vulputate libero et velit interdum." },
  { title: "Camping", img: "/barb.png", desc: "Aenean facilisis, diam in faucibus dignissim." },
  { title: "Hiking", img: "/cyp.png", desc: "Nullam porta, arcu a gravida varius." },
  { title: "Scuba Diving", img: "/srilanka.png", desc: "Suspendisse potenti. Maecenas facilisis." },
];

export default function AdventureSection() {
  return (
    <section className="adventure-section">
      <div className="adventure-container">
        <h2 className="adventure-title">Have an Adventure Today</h2>
        <div className="adventure-grid">
          {adventures.map((a, idx) => (
            <div key={a.title} className={`adv-card adv-${idx + 1}`}>
              <img src={a.img} alt={a.title} className="adv-img" />
              <div className="adv-caption">
                <div className="adv-text">
                  <div className="adv-title-sm">{a.title}</div>
                  <div className="adv-desc">{a.desc}</div>
                </div>
                <button className="adv-btn" aria-label="Explore">
                  <FiArrowRight />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
