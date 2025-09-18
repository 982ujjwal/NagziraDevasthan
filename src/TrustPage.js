// Create this new file at src/TrustPage.js

import React from 'react';
import { FaUserCircle } from 'react-icons/fa';

// --- IMPORTANT: Update this list with your actual trust members ---
const trustMembers = [
  { name: "Shri. Ramesh Sharma", designation: "President" },
  { name: "Smt. Sunita Verma", designation: "Vice President" },
  { name: "Shri. Anil Patel", designation: "Secretary" },
  { name: "Shri. Mukesh Gupta", designation: "Treasurer" },
  { name: "Shri. Prakash Singh", designation: "Trustee" },
  { name: "Smt. Geeta Reddy", designation: "Trustee" },
  { name: "Shri. Harish Kumar", designation: "Trustee" },
  { name: "Shri. Sandeep Mishra", designation: "Trustee" },
];

function TrustPage() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>Nagzira Devsthan Samiti</h1>
        <p>The "Nagzira Devsthan Samiti Charitable Trust" is a dedicated body of members responsible for the administration, development, and smooth functioning of the temple and its associated activities. The samiti is committed to preserving the sanctity of the Devsthan and enhancing the experience for all devotees.</p>
      </div>

      <div className="members-grid">
        {trustMembers.map((member, index) => (
          <div className="member-card" key={index}>
            <FaUserCircle className="icon" />
            <h3>{member.name}</h3>
            <p>{member.designation}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TrustPage;