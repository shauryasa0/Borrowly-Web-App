import BorrowRequestItem from './borrow-request-item';

export default function PendingBorrowRequests(props) {
  const borrowRequestElements = props.borrowRequests.map((request) => {
    return <BorrowRequestItem key={request.id} request={request} />;
  });

  return (
    <section className="card shadow-sm border-0">
      <div className="card-body p-3">
        <h2 className="h5 section-heading mb-3">Pending Borrow Requests</h2>
        {props.requestsLoading ? (
          <p className="text-muted mb-0">Loading requests...</p>
        ) : props.requestsError ? (
          <p className="text-danger mb-0">Error loading requests: {props.requestsError}</p>
        ) : props.borrowRequests.length === 0 ? (
          <p className="text-muted mb-0">No pending requests.</p>
        ) : (
          <ul className="list-unstyled d-grid gap-2 mb-0">
            {borrowRequestElements}
          </ul>
        )}
      </div>
    </section>
  );
}
