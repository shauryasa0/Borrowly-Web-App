import { useState } from 'react';
import BorrowingLogSection from './log/borrowing-log-section';
import PendingBorrowRequests from './log/pending-borrow-requests';
import ReturnReminders from './log/return-reminders';

export default function EquipmentList(props) {
  const equipment = props.equipment;
  const borrowRequests = props.borrowRequests || [];
  const requestsLoading = props.requestsLoading;
  const requestsError = props.requestsError;
  const statusesError = props.statusesError;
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

  const pendingReturns = equipment.filter((item) => {
    return item.status === 'borrowed' || item.status === 'due-soon';
  });

  return (
    <div className="py-3">
      <div className="container">
        {statusesError && (
          <div className="alert alert-warning" role="alert">
            Equipment status updates could not load. Showing starter equipment statuses.
          </div>
        )}

        <div className="row g-3">
          <div className="col-12 col-xl-9">
            <BorrowingLogSection
              equipment={equipment}
              filteredEquipment={filtered}
              searchQuery={searchQuery}
              statusFilter={statusFilter}
              onSearchChange={handleSearchChange}
              onStatusChange={handleStatusChange}
              onClear={handleClear}
            />
          </div>

          <div className="col-12 col-xl-3">
            <ReturnReminders pendingReturns={pendingReturns} />
          </div>
        </div>

        <div className="row mt-3">
          <div className="col-12">
            <PendingBorrowRequests
              borrowRequests={borrowRequests}
              requestsLoading={requestsLoading}
              requestsError={requestsError}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
