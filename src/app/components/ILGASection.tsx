"use client";

import { FiPlay } from "react-icons/fi";

export default function ILGASection() {
  return (
    <section className="ilga-section">
      <div className="ilga-container ilga-spacer">
        <div className="ilga-overlay">
          <a
            href="https://youtu.be/7h4wud3HMZQ?si=8M7azNtutGgw17g3"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Play travel video on YouTube"
            className="ilga-play-center"
          >
            <FiPlay />
          </a>
        </div>
      </div>
    </section>
  );
}
