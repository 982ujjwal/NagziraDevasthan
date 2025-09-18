// Replace all content in src/TemplesPage.js with this

import React, { useState } from 'react';
import { FaPray, FaEye, FaRegClock } from 'react-icons/fa';
import nagmandir from './assets/images/nagmandir.png';
import shivmandir from './assets/images/shivmandir.jpeg';
const templesData = {
  nag_mandir: {
    name: "Nag Mandir",
    image: nagmandir, // Placeholder
    deity: "Nag Baba (The Serpent God)",
    experience: "Feel a powerful, protective energy. The central point of faith for countless devotees seeking blessings for well-being.",
    vibe: "Ancient, Powerful, Protective"
  },
  shiv_mandir: {
    name: "Shiv Mandir",
    image: shivmandir, // Placeholder
    deity: "Lord Shiva",
    experience: "A sanctuary of profound peace perfect for meditation. The air hums with devotion during Mahashivratri.",
    vibe: "Serene, Meditative, Divine"
  },
  ancient_pond: {
    name: "Ancient Holy Pond",
    image: "https://images.unsplash.com/photo-1599818465492-3f626a4a15a8?q=80&w=2070&auto=format&fit=crop", // Placeholder
    deity: "Sacred Waters (Jal Devta)",
    experience: "A place for quiet reflection. The historical waters are considered holy, and the area provides a tranquil natural backdrop.",
    vibe: "Historical, Tranquil, Sacred"
  },
  Durga_mandir: {
    name: "Durga Mandir ",
    image: "https://images.unsplash.com/photo-1615822365285-a7b98972170a?q=80&w=1974&auto=format&fit=crop", // Placeholder
    deity: "Goddess Durga maa",
    experience: "Discover shrines dedicated to feminine divine energy and universal peace, completing the spiritual journey at Nagzira.",
    vibe: "Devotional, Harmonious, Peaceful"
  },
  sai_mandir: {
    name: "Sai Mandir",
    image: "https://images.unsplash.com/photo-1615822365285-a7b98972170a?q=80&w=1974&auto=format&fit=crop", // Placeholder
    deity: "Sai Baba",
    experience: "Discover shrines dedicated to feminine divine energy and universal peace, completing the spiritual journey at Nagzira.",
    vibe: "Devotional, Harmonious, Peaceful"
  }
};

function TemplesPage() {
  const [activeTab, setActiveTab] = useState('nag_mandir');
  const activeTemple = templesData[activeTab];

  const renderTabs = () => {
    return Object.keys(templesData).map(key => (
      <button 
        key={key} 
        className={activeTab === key ? 'tab active' : 'tab'}
        onClick={() => setActiveTab(key)}
      >
        {templesData[key].name}
      </button>
    ));
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>The Sanctuaries of Nagzira</h1>
        <p>Click on a tab to explore the divine abodes that form the heart of this sacred land. Each shrine holds a unique spiritual vibration and history.</p>
      </div>

      <div className="tabs-container">
        <div className="tab-list">
          {renderTabs()}
        </div>
        
        {activeTemple && (
          <div className="tab-content">
            <div className="tab-content-image">
              <img src={activeTemple.image} alt={activeTemple.name} />
            </div>
            <div className="tab-content-details">
              <h3>{activeTemple.name}</h3>
              <p><strong>Primary Deity:</strong> {activeTemple.deity}</p>
              <p><strong>Atmosphere:</strong> {activeTemple.vibe}</p>
              
              <div style={{ margin: '2rem 0' }}>
                <p><FaEye style={{ color: 'var(--accent-color)', marginRight: '10px' }} /> <strong>What to Experience:</strong> {activeTemple.experience}</p>
              </div>
              
              <p><FaRegClock style={{ color: 'var(--accent-color)', marginRight: '10px' }} /> <strong>Best Time to Visit:</strong> During the respective festivals like Nag Panchami or Mahashivratri for a vibrant experience, or on weekdays for a quieter, more personal visit.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TemplesPage;