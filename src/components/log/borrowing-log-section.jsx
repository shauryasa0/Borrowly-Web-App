import EquipmentFilters from '../equipment-filters';
import EquipmentSummary from '../equipment-summary';
import EquipmentTable from './equipment-table';
import MobileEquipmentList from './mobile-equipment-list';

export default function BorrowingLogSection(props) {
  return (
    <section className="card shadow-sm border-0 h-100">
      <div className="card-body p-3">
        <h2 className="h5 section-heading mb-2">Borrowing Log</h2>
        <p className="table-note mb-3">Updated for the current week</p>
        <EquipmentSummary equipment={props.equipment} />

        <EquipmentFilters
          searchQuery={props.searchQuery}
          statusFilter={props.statusFilter}
          onSearchChange={props.onSearchChange}
          onStatusChange={props.onStatusChange}
          onClear={props.onClear}
        />

        {props.filteredEquipment.length === 0 ? (
          <p className="text-muted mt-3">No items match your filters.</p>
        ) : (
          <>
            <MobileEquipmentList equipment={props.filteredEquipment} />
            <EquipmentTable equipment={props.filteredEquipment} />
          </>
        )}
      </div>
    </section>
  );
}
