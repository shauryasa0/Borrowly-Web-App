import ConditionHistoryEntry from './condition-history-entry';

export default function ConditionHistorySection(props) {
  const historyEntries = props.historyEntries;

  const conditionHistoryElements = historyEntries.map((entry) => {
    return (
      <ConditionHistoryEntry
        key={entry.id}
        entry={entry}
      />
    );
  });

  return (
    <section className="history-section">
      <h3>Condition History</h3>
      {props.reportsLoading ? (
        <p className="text-muted mb-0">Loading condition updates...</p>
      ) : props.reportsError ? (
        <p className="text-danger mb-0">Error loading condition updates: {props.reportsError}</p>
      ) : historyEntries.length > 0 ? (
        <div className="timeline">
          {conditionHistoryElements}
        </div>
      ) : (
        <p className="text-muted mb-0">No condition updates yet.</p>
      )}
    </section>
  );
}
