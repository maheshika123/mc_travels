"use client";

interface Destination {
  name: string;
  img: string;
  price: string;
  icon: string;
  desc: string;
}

const destinations: Destination[] = [
  {
    name: "Venice",
    img: "/venice.png",
    price: "$199",
    icon: "/venice.png",
    desc: "Iconic canals, gondolas, and stunning Renaissance architecture.",
  },
  {
    name: "San Paolo",
    img: "/san.png",
    price: "$249",
    icon: "/san.png",
    desc: "Beautiful beaches, vibrant culture, and lush landscapes.",
  },
  {
    name: "Barbados",
    img: "/barb.png",
    price: "$299",
    icon: "/barb.png",
    desc: "Caribbean paradise with crystal-clear waters and white sands.",
  },
  {
    name: "Cyprus",
    img: "/cyp.png",
    price: "$239",
    icon: "/cyp.png",
    desc: "Ancient ruins, sunny coasts, and lovely Mediterranean towns.",
  },
];

export default function DestinationsSection() {
  return (
    <section className="destinations-section">
      <h2 className="destinations-heading">Popular Destinations</h2>
      <div className="destinations-grid">
        {destinations.map((dest) => (
          <div key={dest.name} className="destination-card2">
            <div className="destination-img-wrapper">
              <img src={dest.img} alt={dest.name} className="destination-img" />
              <img src={dest.icon} alt="icon" className="destination-icon" />
            </div>
            <div className="destination-card-content">
              <h3>{dest.name}</h3>
              <p>{dest.desc}</p>
              <span className="dest-price">{dest.price}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
