"use client";

import { useState, useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface Destination {
  id: number;
  name: string;
  image: string;
  description: string;
  price: string;
}

const destinations: Destination[] = [
  {
    id: 1,
    name: "Venice",
    image: "/venice.png",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    price: "$199",
  },
  {
    id: 2,
    name: "San Paolo",
    image: "/san.png",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    price: "$249",
  },
  {
    id: 3,
    name: "Barbados",
    image: "/barb.png",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    price: "$299",
  },
  {
    id: 4,
    name: "Cyprus",
    image: "/cyp.png",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    price: "$239",
  },
];

export default function PopularDestinations() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  return (
    <section className="popular-destinations">
      <div className="destinations-container">
        <h2 className="destinations-title">Popular Destinations</h2>
        
        <div className="destinations-wrapper">
          <button className="nav-arrow nav-arrow-left" onClick={scrollLeft} aria-label="Previous destinations">
            <FiChevronLeft />
          </button>

          <div className="destinations-carousel" ref={scrollContainerRef}>
            {destinations.map((destination) => (
              <div key={destination.id} className="destination-card">
                <div className="card-image-wrapper">
                  <img 
                    src={destination.image} 
                    alt={destination.name}
                    className="card-image"
                  />
                </div>
                <div className="card-content">
                  <h3 className="card-title">{destination.name}</h3>
                  <p className="card-description">{destination.description}</p>
                  <div className="card-price">
                    <span className="price-amount">{destination.price}</span>
                    <span className="price-label">per night</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="nav-arrow nav-arrow-right" onClick={scrollRight} aria-label="Next destinations">
            <FiChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}

