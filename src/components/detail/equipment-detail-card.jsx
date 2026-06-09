import StatusBadge from '../status-badge';
import { formatDate } from '../../utils/date-formatters';

export default function EquipmentDetailCard(props) {
  const item = props.item;
  const imageSrc = item.image ? item.image : '/img/placeholder.jpg';

  return (
    <section className="detail-card">
      <div className="image-container">
        <img
          src={imageSrc}
          alt={item.name}
          className="detail-image"
          onError={props.onImageError}
        />
      </div>

      <div className="detail-info">
        <StatusBadge status={props.status} />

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
            onClick={props.onMarkReturned}
            disabled={props.status === 'returned' || props.markStatus === 'submitting'}
          >
            {props.status === 'returned' ? 'Returned' : props.markStatus === 'submitting' ? 'Saving...' : 'Mark as Returned'}
          </button>
        </div>

        {props.markError && (
          <p className="text-danger mt-2">{props.markError}</p>
        )}
      </div>
    </section>
  );
}
