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

export default function StatusBadge({ status }) {
  return (
    <span className={`badge status-badge ${STATUS_BADGE_CLASSES[status] ? STATUS_BADGE_CLASSES[status] : ''}`}>
      {STATUS_LABELS[status] ? STATUS_LABELS[status] : status}
    </span>
  );
}
