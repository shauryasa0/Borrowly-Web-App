import EquipmentTableRow from './equipment-table-row';

export default function EquipmentTable(props) {
  const tableRowElements = props.equipment.map((item) => {
    return <EquipmentTableRow key={item.id} item={item} />;
  });

  return (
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
  );
}
