import { useState } from 'react';
import { Link } from 'react-router';
import EquipmentCard from './EquipmentCard';
import EquipmentFilters from './EquipmentFilters';
import EquipmentSummary from './EquipmentSummary';
import StatusBadge from './StatusBadge';

export default function EquipmentList(props) {
  const equipment = props.equipment;
  const borrowRequests = props.borrowRequests || [];
  const requestsLoading = props.requestsLoading;
  const requestsError = props.requestsError;
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleStatusChange = (event) => {
    setStatusFilter(event.target.value);
  };

  const handleClear = () => {
    setStatusFilter('all');
    setSearchQuery('');
  };

  const filtered = equipment.filter((item) => {
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const mobileRecordElements = filtered.map((item) => {
    return <EquipmentCard key={item.id} item={item} />;
  });

  const tableRowElements = filtered.map((item) => {
    return (
      <tr key={item.id}>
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
  });

  const pendingReturns = equipment.filter((item) => {
    return item.status === 'borrowed' || item.status === 'due-soon';
  });

  const reminderElements = pendingReturns.map((item) => {
    return (
      <li key={item.id}>
        <strong>
          <Link to={`/detail/${item.id}`}>{item.name}</Link>
        </strong> — due {item.dueDate}, borrowed by {item.borrower}.
      </li>
    );
  });

  const borrowRequestElements = borrowRequests.map((request) => {
    return (
      <li key={request.id} className="border rounded p-2">
        <strong>{request.applicantName}</strong> requested{' '}
        <em>{request.itemName}</em>
        {request.startDate && <span> · {request.startDate}</span>}
        {request.endDate && <span> – {request.endDate}</span>}
      </li>
    );
  });

  return (
    <div className="py-3">
      <div className="container">
        <div className="row g-3">
          <div className="col-12 col-xl-9">
            <section className="card shadow-sm border-0 h-100">
              <div className="card-body p-3">
                <h2 className="h5 section-heading mb-2">Borrowing Log</h2>
                <p className="table-note mb-3">Updated for the current week</p>
                <EquipmentSummary equipment={equipment} />

                <EquipmentFilters
                  searchQuery={searchQuery}
                  statusFilter={statusFilter}
                  onSearchChange={handleSearchChange}
                  onStatusChange={handleStatusChange}
                  onClear={handleClear}
                />

                {filtered.length === 0 ? (
                  <p className="text-muted mt-3">No items match your filters.</p>
                ) : (
                  <>
                    <ul className="mobile-record-list">
                      {mobileRecordElements}
                    </ul>

                    <div className="desktop-table-view table-responsive">
                      <table className="table table-striped table-hover align-middle caption-top mb-0">
                        <caption className="fw-semibold text-secondary pt-0">
                          Borrowing entries for the current week
                        </caption>
                        <thead className="table-light">
                          <tr>
                            <th scope="col">Item</th>
                            <th scope="col">Borrower</th>
                            <th scope="col">Borrow date</th>
                            <th scope="col">Due date</th>
                            <th scope="col">Status</th>
                            <th scope="col">Condition note</th>
                          </tr>
                        </thead>
                        <tbody>
                          {tableRowElements}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </div>
            </section>
          </div>

          <div className="col-12 col-xl-3">
            <section className="card shadow-sm border-0 h-100">
              <div className="card-body p-3">
                <h2 className="h5 section-heading mb-3">Return reminders</h2>
                {pendingReturns.length === 0 ? (
                  <p className="text-muted mb-0">No pending returns.</p>
                ) : (
                  <ul className="list-unstyled d-grid gap-3 mb-0">
                    {reminderElements}
                  </ul>
                )}
              </div>
            </section>
          </div>
        </div>

        <div className="row mt-3">
          <div className="col-12">
            <section className="card shadow-sm border-0">
              <div className="card-body p-3">
                <h2 className="h5 section-heading mb-3">Pending Borrow Requests</h2>
                {requestsLoading ? (
                  <p className="text-muted mb-0">Loading requests...</p>
                ) : requestsError ? (
                  <p className="text-danger mb-0">Error loading requests: {requestsError}</p>
                ) : borrowRequests.length === 0 ? (
                  <p className="text-muted mb-0">No pending requests.</p>
                ) : (
                  <ul className="list-unstyled d-grid gap-2 mb-0">
                    {borrowRequestElements}
                  </ul>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
