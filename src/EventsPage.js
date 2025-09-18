// Replace all content in src/EventsPage.js with this

import React from 'react';

const events = [
  {
    title: "Harinam Saptah",
    timing: "Week before Mahashivratri",
    description: "The entire region is enveloped in a spiritual aura during this week-long festival of continuous chanting (Naam Jaap). It is a profound experience of community devotion.",
    activities: ["24/7 Holy Chanting", "Spiritual Discourses", "Grand 'Maha Prasad' Feast"]
  },
  {
    title: "Mahashivratri",
    timing: "Phalguna Month (Feb/Mar)",
    description: "The Great Night of Shiva is the pinnacle of celebrations at the Shiv Mandir. Thousands of devotees observe fasts and participate in night-long prayers and rituals.",
    activities: ["Special Midnight Puja", "Offerings of Bilva Leaves", "Night-long Vigil and Bhajans"]
  },
  {
    title: "Nag Panchami",
    timing: "Shravana Month (Jul/Aug)",
    description: "This is the most important festival at the Nag Mandir. Devotees from far and wide come to offer milk and prayers, seeking the blessings and protection of the Serpent God.",
    activities: ["Main Puja at Nag Mandir", "Offerings of Milk and Flowers", "Community Fairs"]
  },
];

function EventsPage() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>Celebrations of Faith</h1>
        <p>The festivals at Nagzira Devsthan are vibrant, faith-filled events that bring thousands of people together in a grand display of devotion and community spirit.</p>
      </div>
      
      <div className="timeline-container">
        {events.map((event, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h2>{event.title}</h2>
              <strong>{event.timing}</strong>
              <p>{event.description}</p>
              <ul>
                {event.activities.map((activity, i) => <li key={i}>{activity}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EventsPage;