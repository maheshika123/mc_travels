"use client";

const awards = [
  { title: "Attractions", subtitle: "Top 10 Attractions", img: "/srilanka.png" },
  { title: "Hotels", subtitle: "Top 10 Hotels", img: "/venice.png" },
  { title: "Resorts", subtitle: "Top 5 Resorts", img: "/san.png" },
  { title: "Landmarks", subtitle: "Top 10 Landmarks", img: "/barb.png" },
  { title: "Beaches", subtitle: "Top 10 Beaches", img: "/cyp.png" },
  { title: "Islands", subtitle: "Top 10 Islands", img: "/srilanka.png" },
];

export default function NewsletterAwardsSection() {
  return (
    <section className="newsletter-awards-section">
      <div className="newsletter-awards-container">
        <div className="newsletter-card">
          <h3 className="newsletter-title">NEWSLETTER</h3>
          <p className="newsletter-desc">
            Lorem ipsum dolor sit amet, consec adipiscing elit. Nunc vulputate
          </p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="text" className="newsletter-input" placeholder="Your name" />
            <input type="email" className="newsletter-input" placeholder="Your email" />
            <button className="newsletter-btn" type="submit">SUBSCRIBE</button>
          </form>
        </div>

        <div className="awards-list">
          <h2 className="awards-heading">Award Winning</h2>
          <p className="awards-sub">
            Lorem ipsum dolor sit amet, consec adipiscing elit. Nunc vulputate
          </p>
          <div className="awards-grid">
            {awards.map((a) => (
              <div key={a.title} className="award-item">
                <img src={a.img} alt={a.title} className="award-thumb" />
                <div className="award-text">
                  <span className="award-title">{a.title}</span>
                  <span className="award-subtitle">{a.subtitle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
