// Create this new file at src/ImageSlider.js

import React from "react";
import Slider from "react-slick";

// Import the required CSS files for the slider
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function ImageSlider() {
  const settings = {
    dots: true,       // Show dot indicators at the bottom
    infinite: true,   // Loop the slides
    speed: 500,       // Transition speed in ms
    slidesToShow: 1,  // Show one slide at a time
    slidesToScroll: 1,// Scroll one slide at a time
    autoplay: true,   // Make the slider automatically swipe
    autoplaySpeed: 3000, // Time between each auto-swipe (3 seconds)
  };

  // --- IMPORTANT ---
  // These are placeholder images. You will replace these with your own temple photos.
  const images = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1588243178319-224d8b6f385c?q=80&w=2070&auto=format&fit=crop",
      alt: "Serene temple nestled in nature"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1621679092497-6923ad2f39e3?q=80&w=1932&auto=format&fit=crop",
      alt: "Closeup of a shivling"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1599818465492-3f626a4a15a8?q=80&w=2070&auto=format&fit=crop",
      alt: "A beautiful ancient pond near a temple"
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1547962635-b4dce18a2575?q=80&w=2071&auto=format&fit=crop",
      alt: "Devotees during a festival"
    }
  ];

  return (
    <div className="slider-container">
      <Slider {...settings}>
        {images.map((image) => (
          <div key={image.id}>
            <img src={image.url} alt={image.alt} />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default ImageSlider;