// Create this new file at src/DonatePage.js

import React from 'react';
// --- Make sure you have your QR code at this path ---
import qrCodeImage from './assets/images/qrCodeImage.jpeg';

function DonatePage() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>e-Daan (Online Donation)</h1>
        <p>Your generous contributions help in the daily operations of the temple, organizing festivals, serving the community, and undertaking development projects. Every donation, big or small, is a valuable part of this sacred endeavor.</p>
      </div>

      <div className="donate-container">
        <div className="qr-code-wrapper">
          <h3>Scan to Donate via UPI</h3>
          <p>You can use any UPI-enabled app like Google Pay, PhonePe, Paytm, etc.</p>
          <img src={qrCodeImage} alt="Donation QR Code for Nagzira Devsthan" />
        </div>

        <div className="bank-details">
            <h3>For Direct Bank Transfer (NEFT/IMPS)</h3>
            {/* --- IMPORTANT: Update these details --- */}
            <p><strong>Account Name:</strong> Nagzira Devsthan Charitable Trust Gobarwahi</p>
            <p><strong>Bank Name:</strong> State Bank of India</p>
            <p><strong>Account Number:</strong> 44005081159</p>
            <p><strong>IFSC Code:</strong> SBIN0005434</p>
            <p><strong>Branch:</strong>Gobarwahi</p>
        </div>
      </div>
    </div>
  );
}

export default DonatePage;