const title = 'About Equipment Borrowing Log';
const subtitle = 'Managing shared resources efficiently';
const description = 'This application provides a centralized platform for tracking borrowed equipment, managing checkout records, and maintaining condition histories. It ensures transparency and accountability in our resource-sharing process.';

const missionItems = [
  'Streamline equipment borrowing and tracking',
  'Maintain comprehensive condition records',
  'Ensure accountability and accessibility',
];

const teamMembers = [
  { name: 'Shaurya Addagatla', role: 'Content Design' },
  { name: 'Krista Liu', role: 'UI/UX Design' },
  { name: 'Austin Liu', role: 'Backend Architecture' },
  { name: 'Khoi Do', role: 'Data Management' },
];

const features = [
  { title: 'Equipment Tracking', description: 'Real-time status updates on borrowed items with detailed borrower information.' },
  { title: 'Condition History', description: 'Comprehensive timeline of equipment conditions and maintenance records.' },
  { title: 'Easy Borrowing', description: 'Simple forms to add new entries and manage the borrowing process.' },
  { title: 'Availability Overview', description: 'Quick view of all available equipment and their current status.' },
];

export default function AboutPage() {
  const missionList = missionItems.map((item, index) => (
    <div key={index} className="mission-card">
      <p>{item}</p>
    </div>
  ));

  const teamList = teamMembers.map((member, index) => (
    <div key={index} className="team-card">
      <h3>{member.name}</h3>
      <p>{member.role}</p>
    </div>
  ));

  const featureList = features.map((feature, index) => (
    <div key={index} className="feature-item">
      <h3>{feature.title}</h3>
      <p>{feature.description}</p>
    </div>
  ));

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
            {missionList}
          </div>
        </div>
      </section>

      <section className="about-section">
        <div>
          <h2>Our Team</h2>
          <div className="team-grid">
            {teamList}
          </div>
        </div>
      </section>

      <section className="about-section">
        <div>
          <h2>Key Features</h2>
          <div className="features-list">
            {featureList}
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
