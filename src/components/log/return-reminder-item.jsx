import { Link } from 'react-router';

export default function ReturnReminderItem(props) {
  const item = props.item;

  return (
    <li>
      <strong>
        <Link to={`/detail/${item.id}`}>{item.name}</Link>
      </strong> — due {item.dueDate}, borrowed by {item.borrower}.
    </li>
  );
}
