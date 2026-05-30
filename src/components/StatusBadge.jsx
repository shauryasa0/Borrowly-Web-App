const STATUS_LABELS = {
  borrowed: 'Borrowed',
  'due-soon': 'Due Soon',
  returned: 'Returned',
  available: 'Available',
};

const STATUS_BADGE_CLASSES = {
  borrowed: 'status-badge-borrowed',
  'due-soon': 'status-badge-warning',
  returned: 'status-badge-returned',
  available: 'status-badge-available',
};

export default function StatusBadge(props) {
  const badgeClass = STATUS_BADGE_CLASSES[props.status] ? STATUS_BADGE_CLASSES[props.status] : '';
  const statusLabel = STATUS_LABELS[props.status] ? STATUS_LABELS[props.status] : props.status;

  return (
    <span className={`badge status-badge ${badgeClass}`}>
      {statusLabel}
    </span>
  );
}
