import { useState } from 'react';
import { Link } from 'react-router-dom';

const STATUS_LABELS = {
  borrowed: 'Borrowed',
  'due-soon': 'Due Soon',
  returned: 'Returned',
  available: 'Available',
};

const STATUS_BADGE_CLASSES = {
  borrowed: 'status-badge-borrowed',
  'due-soon': 'status-badge-warning',
  returned: 'status-badge-returned',
  available: 'status-badge-available',
};

function StatusBadge({ status }) {
  return (
    <span className={`badge status-badge ${STATUS_BADGE_CLASSES[status] ? STATUS_BADGE_CLASSES[status] : ''}`}>
      {STATUS_LABELS[status] ? STATUS_LABELS[status] : status}
    </span>
  );
}

function EquipmentCard({ item }) {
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

export default function EquipmentList({ equipment }) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = equipment.filter((item) => {
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <main className="py-3">
      <div className="container">
        <div className="row g-3">
          <div className="col-12 col-xl-9">
            <section className="card shadow-sm border-0 h-100">
              <div className="card-body p-3">
                <h2 className="h5 section-heading mb-2">Borrowing Log</h2>
                <p className="table-note mb-3">Updated for the current week</p>

                <div className="filter-form">
                  <div className="row g-2 align-items-end">
                    <div className="col-12 col-sm-6">
                      <label htmlFor="search-input">Search by item name</label>
                      <input
                        id="search-input"
                        type="text"
                        className="form-control"
                        placeholder="e.g. MacBook"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <div className="col-12 col-sm-4">
                      <label htmlFor="status-filter">Filter by status</label>
                      <select
                        id="status-filter"
                        className="form-select"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                      >
                        <option value="all">All</option>
                        <option value="borrowed">Borrowed</option>
                        <option value="due-soon">Due Soon</option>
                        <option value="returned">Returned</option>
                        <option value="available">Available</option>
                      </select>
                    </div>
                    <div className="col-12 col-sm-2">
                      <button
                        className="btn btn-return w-100"
                        onClick={() => { setStatusFilter('all'); setSearchQuery(''); }}
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                </div>

                {filtered.length === 0 ? (
                  <p className="text-muted mt-3">No items match your filters.</p>
                ) : (
                  <>
                    <ul className="mobile-record-list">
                      {filtered.map((item) => (
                        <EquipmentCard key={item.id} item={item} />
                      ))}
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
                          {filtered.map((item) => (
                            <tr key={item.id}>
                              <th scope="row">{item.name}</th>
                              <td>{item.borrower ? item.borrower : '—'}</td>
                              <td>{item.borrowDate ? item.borrowDate : '—'}</td>
                              <td>{item.dueDate ? item.dueDate : '—'}</td>
                              <td><StatusBadge status={item.status} /></td>
                              <td>{item.condition ? item.condition : '—'}</td>
                            </tr>
                          ))}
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
                {equipment.filter((item) => item.status === 'borrowed' || item.status === 'due-soon').length === 0 ? (
                  <p className="text-muted mb-0">No pending returns.</p>
                ) : (
                  <ul className="list-unstyled d-grid gap-3 mb-0">
                    {equipment
                      .filter((item) => item.status === 'borrowed' || item.status === 'due-soon')
                      .map((item) => (
                        <li key={item.id}>
                          <strong>{item.name}</strong> — due {item.dueDate}, borrowed by {item.borrower}.
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
