export default function FeatureCard(props) {
  const feature = props.feature;

  return (
    <div className="feature-item">
      <h3>{feature.title}</h3>
      <p>{feature.description}</p>
    </div>
  );
}
