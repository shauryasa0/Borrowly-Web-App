import ReturnReminderItem from './return-reminder-item';

export default function ReturnReminders(props) {
  const reminderElements = props.pendingReturns.map((item) => {
    return <ReturnReminderItem key={item.id} item={item} />;
  });

  return (
    <section className="card shadow-sm border-0 h-100">
      <div className="card-body p-3">
        <h2 className="h5 section-heading mb-3">Return reminders</h2>
        {props.pendingReturns.length === 0 ? (
          <p className="text-muted mb-0">No pending returns.</p>
        ) : (
          <ul className="list-unstyled d-grid gap-3 mb-0">
            {reminderElements}
          </ul>
        )}
      </div>
    </section>
  );
}
