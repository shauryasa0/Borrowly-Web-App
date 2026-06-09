export default function BorrowRequestItem(props) {
  const request = props.request;

  return (
    <li className="border rounded p-2">
      <strong>{request.applicantName}</strong> requested{' '}
      <em>{request.itemName}</em>
      {request.startDate && <span> · {request.startDate}</span>}
      {request.endDate && <span> – {request.endDate}</span>}
    </li>
  );
}
