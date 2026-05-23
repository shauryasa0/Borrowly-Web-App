import React from 'react';
import '../index.css';

export default function AboutPage({ data = {} }) {
  const {
    title = 'About Equipment Borrowing Log',
    subtitle = 'Managing shared resources efficiently',
    mission = [
      'Streamline equipment borrowing and tracking',
      'Maintain comprehensive condition records',
      'Ensure accountability and accessibility'
    ],
    team = [
      { name: 'Shaurya Addagatla', role: 'Content Design' },
      { name: 'Krista Liu', role: 'UI/UX Design' },
      { name: 'Austin Liu', role: 'Backend Architecture' },
      { name: 'Khoi Do', role: 'Data Management' }
    ],
    description = 'This application provides a centralized platform for tracking borrowed equipment, managing checkout records, and maintaining condition histories. It ensures transparency and accountability in our resource-sharing process.'
  } = data;

  return (
    <>
      <section className="about-hero">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </section>

      <section className="about-section">
        <div>
          <h2>Our Mission</h2>
          <p>{description}</p>
          
          <div className="mission-grid">
            {mission.map((item, index) => (
              <div key={index} className="mission-card">
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section">
        <div>
          <h2>Our Team</h2>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section">
        <div>
          <h2>Key Features</h2>
          <div className="features-list">
            <div className="feature-item">
              <h3>Equipment Tracking</h3>
              <p>Real-time status updates on borrowed items with detailed borrower information.</p>
            </div>
            <div className="feature-item">
              <h3>Condition History</h3>
              <p>Comprehensive timeline of equipment conditions and maintenance records.</p>
            </div>
            <div className="feature-item">
              <h3>Easy Borrowing</h3>
              <p>Simple forms to add new entries and manage the borrowing process.</p>
            </div>
            <div className="feature-item">
              <h3>Availability Overview</h3>
              <p>Quick view of all available equipment and their current status.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div>
          <h2>Get in Touch</h2>
          <p>Have questions or suggestions? We'd love to hear from you!</p>
          <a href="mailto:feedback@equipmentlog.test" className="contact-btn">
            Send Feedback
          </a>
        </div>
      </section>
    </>
  );
}