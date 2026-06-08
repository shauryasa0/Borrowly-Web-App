import { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router';
import { getDatabase, ref, set } from 'firebase/database';
import StatusBadge from './StatusBadge';

function formatDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(year, month - 1, day));
}

function ConditionHistoryEntry(props) {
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

export default function EquipmentDetail(props) {
  const params = useParams();
  const id = Number(params.id);
  const item = props.items.find((currentItem) => {
    return currentItem.id === id;
  });

  const [status, setStatus] = useState(item ? item.status : null);
  const [markError, setMarkError] = useState(null);

  if (!item) {
    return <Navigate to="/" />;
  }

  const imageSrc = item.image ? item.image : '/img/placeholder.jpg';
  const conditionHistory = item.conditionHistory ? item.conditionHistory : [];

  const handleMarkReturned = () => {
    const previousStatus = status;
    setStatus('returned');
    setMarkError(null);

    const db = getDatabase();
    set(ref(db, 'equipmentStatus/' + item.id), 'returned')
      .catch(() => {
        setStatus(previousStatus);
        setMarkError('Could not save status. Please try again.');
      });
  };

  const handleImageError = (event) => {
    event.target.src = '/img/placeholder.jpg';
  };

  const conditionHistoryElements = conditionHistory.map((entry, index) => {
    return (
      <ConditionHistoryEntry
        key={index}
        entry={entry}
      />
    );
  });

  return (
    <div className="detail-container">
      <Link to="/" className="back-class">
        ← Back
      </Link>

      <article className="equipment-record">
        <section className="detail-card">
          <div className="image-container">
            <img
              src={imageSrc}
              alt={item.name}
              className="detail-image"
              onError={handleImageError}
            />
          </div>

          <div className="detail-info">
            <StatusBadge status={status} />

            <h2>{item.name}</h2>

            <ul className="detail-list">
              {item.borrower && (
                <li>
                  <strong>Borrower:</strong> {item.borrower}
                </li>
              )}

              {item.borrowDate && (
                <li>
                  <strong>Borrowed On:</strong> {formatDate(item.borrowDate)}
                </li>
              )}

              {item.dueDate && (
                <li>
                  <strong>Expected Return:</strong> {formatDate(item.dueDate)}
                </li>
              )}

              {item.condition && (
                <li>
                  <strong>Condition:</strong> {item.condition}
                </li>
              )}
            </ul>

            <div className="action-buttons">
              <button
                className="btn btn-return"
                onClick={handleMarkReturned}
                disabled={status === 'returned'}
              >
                {status === 'returned' ? 'Returned' : 'Mark as Returned'}
              </button>
            </div>

            {markError && (
              <p className="text-danger mt-2">{markError}</p>
            )}
          </div>
        </section>

        {conditionHistory.length > 0 && (
          <section className="history-section">
            <h3>Condition History</h3>
            <div className="timeline">
              {conditionHistoryElements}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
