import { useState, useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router';
import { getDatabase, ref, set } from 'firebase/database';
import StatusBadge from './StatusBadge';
import { fetchEquipmentById, updateEquipment } from '../data/firebaseService';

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

export default function EquipmentDetail() {
  const params = useParams();
  const id = params.id;
  
  const [item, setItem] = useState(null);
  const [status, setStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const loadEquipment = async () => {
      try {
        setIsLoading(true);
        const data = await fetchEquipmentById(id);
        if (data) {
          setItem(data);
          setStatus(data.status);
        } else {
          setError('Item not found');
        }
      } catch (err) {
        console.error('Error loading equipment:', err);
        setError('Failed to load item details');
      } finally {
        setIsLoading(false);
      }
    };

    loadEquipment();
  }, [id]);

  if (isLoading) {
    return (
      <div className="py-3">
        <div className="container">
          <p className="text-center text-muted">Loading item details...</p>
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="detail-container">
        <Link to="/" className="back-class">
          ← Back
        </Link>
        <div className="alert alert-danger">
          <strong>Error:</strong> {error || 'Item not found'}
        </div>
      </div>
    );
  }

  const imageSrc = imageError ? '/img/placeholder.jpg' : (item.image ? item.image : '/img/placeholder.jpg');
  const conditionHistory = item.conditionHistory ? item.conditionHistory : [];

  const handleMarkReturned = async () => {
    try {
      setIsUpdating(true);
      await updateEquipment(id, { status: 'returned' });
      setStatus('returned');
    } catch (err) {
      console.error('Error updating status:', err);
      setError('Failed to update item status');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleImageError = () => {
    setImageError(true);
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
                disabled={status === 'returned' || isUpdating}
              >
                {isUpdating ? 'Updating...' : status === 'returned' ? 'Returned' : 'Mark as Returned'}
              </button>
              <button className="btn btn-edit" disabled>Edit Entry</button>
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
