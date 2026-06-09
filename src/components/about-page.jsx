import AboutSection from './about/about-section';
import FeatureCard from './about/feature-card';
import MissionCard from './about/mission-card';
import TeamMemberCard from './about/team-member-card';
import { aboutDescription, features, missionItems, teamMembers } from '../data/about-content';

export default function AboutPage() {
  const missionList = missionItems.map((item) => {
    return <MissionCard key={item} item={item} />;
  });

  const teamList = teamMembers.map((member) => {
    return <TeamMemberCard key={member.name} member={member} />;
  });

  const featureList = features.map((feature) => {
    return <FeatureCard key={feature.title} feature={feature} />;
  });

  return (
    <>
      <AboutSection title="Our Mission">
        <p>{aboutDescription}</p>
        <div className="mission-grid">
          {missionList}
        </div>
      </AboutSection>

      <AboutSection title="Our Team">
        <div className="team-grid">
          {teamList}
        </div>
      </AboutSection>

      <AboutSection title="Key Features">
        <div className="features-list">
          {featureList}
        </div>
      </AboutSection>

      <AboutSection title="Get in Touch">
        <p>Have questions or suggestions? We'd love to hear from you!</p>
        <a href="mailto:feedback@equipmentlog.test" className="contact-btn">
          Send Feedback
        </a>
      </AboutSection>
    </>
  );
}
