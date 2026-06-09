export default function SummaryMetric(props) {
  return (
    <li className="summary-metric">
      <span className="summary-value">{props.value}</span>
      <span className="summary-label">{props.label}</span>
    </li>
  );
}
