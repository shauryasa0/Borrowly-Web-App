export default function TeamMemberCard(props) {
  const member = props.member;

  return (
    <div className="team-card">
      <h3>{member.name}</h3>
      <p>{member.role}</p>
    </div>
  );
}
