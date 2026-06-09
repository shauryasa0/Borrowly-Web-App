export default function EquipmentFilters(props) {
  return (
    <div className="filter-form">
      <div className="row g-2 align-items-end">
        <div className="col-12 col-sm-6">
          <label htmlFor="search-input">Search by item name</label>
          <input
            id="search-input"
            name="searchQuery"
            type="text"
            className="form-control"
            placeholder="e.g. MacBook"
            value={props.searchQuery}
            onChange={props.onSearchChange}
          />
        </div>
        <div className="col-12 col-sm-4">
          <label htmlFor="status-filter">Filter by status</label>
          <select
            id="status-filter"
            name="statusFilter"
            className="form-select"
            value={props.statusFilter}
            onChange={props.onStatusChange}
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
            onClick={props.onClear}
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
