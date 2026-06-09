import { Link } from 'react-router';
import StatusBadge from './status-badge';

export default function EquipmentCard(props) {
  const item = props.item;

  return (
    <li className="record-card">
      <div className="record-card-header">
        <h3><Link to={`/detail/${item.id}`}>{item.name}</Link></h3>
        <StatusBadge status={item.status} />
      </div>
      <dl className="record-details">
        {item.borrower && (
          <div>
            <dt>Borrower</dt>
            <dd>{item.borrower}</dd>
          </div>
        )}
        {item.borrowDate && (
          <div>
            <dt>Borrow date</dt>
            <dd>{item.borrowDate}</dd>
          </div>
        )}
        {item.dueDate && (
          <div>
            <dt>Due date</dt>
            <dd>{item.dueDate}</dd>
          </div>
        )}
        {item.condition && (
          <div>
            <dt>Condition</dt>
            <dd>{item.condition}</dd>
          </div>
        )}
        {item.availableUntil && (
          <div>
            <dt>Available until</dt>
            <dd>{item.availableUntil}</dd>
          </div>
        )}
      </dl>
    </li>
  );
}
