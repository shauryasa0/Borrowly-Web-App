export default function AboutSection(props) {
  return (
    <section className="about-section">
      <div>
        <h2>{props.title}</h2>
        {props.children}
      </div>
    </section>
  );
}
