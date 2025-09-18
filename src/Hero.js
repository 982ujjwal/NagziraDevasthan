// Create this new file at src/Hero.js

import React from 'react';
import Slider from 'react-slick';
import { Link } from 'react-router-dom';

// Import slider CSS
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Import local images (make sure to create this folder and add images)
import hero1 from './assets/images/hero1.png';
import hero2 from './assets/images/hero2.png';
import hero3 from './assets/images/hero2.png';

function Hero() {
    const settings = {
        dots: false,
        infinite: true,
        speed: 1000,
        fade: true, // Use fade effect for a smoother transition
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        arrows: false // Hiding the arrows for a cleaner look
    };

    const images = [
        { id: 1, url: hero1, alt: "A serene view of Nagzira Devsthan" },
        { id: 2, url: hero2, alt: "Sacred pond at the temple" },
        { id: 3, url: hero3, alt: "Festival celebration at Nagzira" }
    ];

    return (
        <section className="hero-section">
            <Slider {...settings} className="hero-slider">
                {images.map(image => (
                    <div key={image.id}>
                        <img src={image.url} alt={image.alt} />
                    </div>
                ))}
            </Slider>
            <div className="hero-content">
                <h1>Experience Divine Serenity</h1>
                <p>Nagzira Devsthan, Gobarwahi. A sacred confluence of faith and nature's beauty.</p>
                <Link to="/temples" className="cta-button">Explore The Temples</Link>
            </div>
        </section>
    );
}

export default Hero;