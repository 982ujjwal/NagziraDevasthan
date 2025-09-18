// Replace the content of src/HowToReachPage.js with this

import React from 'react';
import { FaTrain, FaBusAlt } from 'react-icons/fa';

function HowToReachPage() {
  return (
    <div className="container">
      <h1 className="section-title">Plan Your Visit</h1>
      <p style={{textAlign: 'center', maxWidth: '700px', margin: '1rem auto 3rem auto'}}>
        Nagzira Devsthan is located in Gobarwahi (Tah. Tumsar, Dist. Bhandara) and is well-connected for a comfortable journey.
      </p>

      <div className="attractions-grid">
        <div className="attraction-card">
          <FaTrain className="icon" />
          <h3>By Train</h3>
          <p>The most convenient railway station is <strong>Gobarwahi Railway Station</strong>. The station is well-integrated with the regional rail network. From there, local transport like auto-rickshaws are readily available to take you to the temple.</p>
        </div>
        <div className="attraction-card">
          <FaBusAlt className="icon" />
          <h3>By Bus (MSRTC)</h3>
          <p>Regular services by the Maharashtra State Road Transport Corporation (MSRTC) connect Gobarwahi to major hubs like Tumsar and Bhandara. Alight at the Gobarwahi bus stop, from where the temple is a short journey away.</p>
        </div>
      </div>
    </div>
  );
}

export default HowToReachPage;