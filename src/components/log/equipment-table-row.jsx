import { Link } from 'react-router';
import StatusBadge from '../status-badge';

export default function EquipmentTableRow(props) {
  const item = props.item;

  return (
    <tr>
      <th scope="row">
        <Link to={`/detail/${item.id}`}>{item.name}</Link>
      </th>
      <td>{item.borrower ? item.borrower : '—'}</td>
      <td>{item.borrowDate ? item.borrowDate : '—'}</td>
      <td>{item.dueDate ? item.dueDate : '—'}</td>
      <td><StatusBadge status={item.status} /></td>
      <td>{item.condition ? item.condition : '—'}</td>
    </tr>
  );
}
