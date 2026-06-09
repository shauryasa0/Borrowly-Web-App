export default function ConditionHistoryEntry(props) {
  const entry = props.entry;

  return (
    <div className="timeline-entry">
      <div className="timeline-dot"></div>
      <div className="timeline-content">
        <p className="timeline-date">{entry.date}</p>
        <p className="timeline-note">{entry.note}</p>
      </div>
    </div>
  );
}
