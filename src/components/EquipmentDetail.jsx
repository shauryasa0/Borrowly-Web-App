import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import '../index.css';

export default function EquipmentDetail(props) {
  const params = useParams();
  const id = Number(params.id);
  const item = props.items.find(i => i.id === id);

  if (!item) {
    return <Navigate to="/" />;
  }

  const getStatusBadgeClass = (status) => {
    const baseClass = 'status-badge';
    if (status === 'borrowed') {
      return `${baseClass} status-badge-borrowed`;
    } else if (status === 'due-soon') {
      return `${baseClass} status-badge-due-soon`;
    } else if (status === 'returned') {
      return `${baseClass} status-badge-returned`;
    }
    return baseClass;
  };

  const getStatusText = (status) => {
    if (status === 'borrowed') {
      return 'Currently Borrowed';
    } else if (status === 'due-soon') {
      return 'Due Soon';
    } else if (status === 'returned') {
      return 'Returned';
    }
    return status;
  };

  return (
    <div className="detail-container">
      <a href="/" className="back-class">
        ← Back
      </a>

      <article className="equipment-record">
        <section className="detail-card">
          <div className="image-container">
            <img
              src={item.image}
              alt={item.name}
              className="detail-image"
              onError={(e) => (e.target.src = '/img/placeholder.jpg')}
            />
          </div>

          <div className="detail-info">
            <span className={getStatusBadgeClass(item.status)}>
              {getStatusText(item.status)}
            </span>

            <h2>{item.name}</h2>

            <ul className="detail-list">
              {item.borrower && (
                <li>
                  <strong>Borrower:</strong> {item.borrower}
                </li>
              )}

              {item.borrowDate && (
                <li>
                  <strong>Borrowed On:</strong>{' '}
                  {new Date(item.borrowDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </li>
              )}

              {item.dueDate && (
                <li>
                  <strong>Expected Return:</strong>{' '}
                  {new Date(item.dueDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </li>
              )}

              {item.condition && (
                <li>
                  <strong>Condition:</strong> {item.condition}
                </li>
              )}
            </ul>

            <div className="action-buttons">
              <button className="btn btn-return">Mark as Returned</button>
              <button className="btn btn-edit">Edit Entry</button>
            </div>
          </div>
        </section>

        {item.conditionHistory && item.conditionHistory.length > 0 && (
          <section className="history-section">
            <h3>Condition History</h3>
            <div className="timeline">
              {item.conditionHistory.map((entry, index) => (
                <div key={index} className="timeline-entry">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <p className="timeline-date">{entry.date}</p>
                    <p className="timeline-note">{entry.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}