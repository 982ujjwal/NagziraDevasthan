// Replace the content of src/HomePage.js with this

import React from 'react';
import Hero from './Hero'; // Import our new Hero component
import { FaHeart, FaTree, FaWater, FaUsers, FaCalendarAlt } from 'react-icons/fa'; // Import icons

function HomePage() {
  return (
    <div>
      <Hero />

      <div className="container">
        {/* --- Welcome Section --- */}
        <section style={{ textAlign: 'center', margin: '4rem 0' }}>
          <h2 className="section-title">A Sacred Haven</h2>
          <p style={{ maxWidth: '800px', margin: '1rem auto', fontSize: '1.1rem' }}>
            Nestled in the breathtaking landscape of Gobarwahi, between serene mountains, lies the Nagzira Devsthan. It is more than a temple; it is an experience of peace, a sanctuary for the soul, and a testament to centuries of unwavering faith. Here, nature and divinity embrace, offering a tranquil retreat to every devotee who walks its holy ground.
          </p>
        </section>

        {/* --- Attractions Section with Icons --- */}
        <section>
          <h2 className="section-title">Key Attractions</h2>
          <div className="attractions-grid">
            <div className="attraction-card">
              <FaHeart className="icon" />
              <h3>The Sacred Temples</h3>
              <p>Home to the powerful Nag Mandir, a divine Shiv Mandir, Durga Mandir, and Sai Mandir, each offering a unique spiritual experience.</p>
            </div>
            <div className="attraction-card">
              <FaWater className="icon" />
              <h3>Ancient Holy Pond</h3>
              <p>Discover the historical pond, a source of holy water and a place of quiet reflection, revered for its historical and spiritual significance.</p>
            </div>
            <div className="attraction-card">
              <FaUsers className="icon" />
              <h3>Vibrant Festivals</h3>
              <p>Feel the divine energy during Mahashivratri and Nag Panchami, where thousands gather to celebrate and seek blessings.</p>
            </div>
          </div>
        </section>
        
        {/* --- Events Section --- */}
        <section style={{ textAlign: 'center', margin: '4rem 0', background: '#fff', padding: '3rem', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
          <FaCalendarAlt style={{ fontSize: '3rem', color: 'var(--primary-color)'}}/>
           <h2 style={{ fontFamily: 'var(--font-heading)', marginTop: '1rem' }}>Annual Harinam Saptah</h2>
           <p style={{ maxWidth: '800px', margin: '1rem auto', fontSize: '1.1rem' }}>
            Before Mahashivratri, the entire area echoes with devotion during the week-long Harinam Saptah. This grand event culminates in a 'Maha Prasad', a blessed feast served to over 7,000 devotees in a beautiful display of community and faith.
           </p>
        </section>

      </div>
    </div>
  );
}

export default HomePage;