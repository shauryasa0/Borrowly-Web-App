function SummaryMetric(props) {
  return (
    <li className="summary-metric">
      <span className="summary-value">{props.value}</span>
      <span className="summary-label">{props.label}</span>
    </li>
  );
}

function countItemsWithStatus(equipment, status) {
  const matchingItems = equipment.filter((item) => {
    return item.status === status;
  });

  return matchingItems.length;
}

export default function EquipmentSummary(props) {
  const equipment = props.equipment;
  const borrowedCount = countItemsWithStatus(equipment, 'borrowed');
  const dueSoonCount = countItemsWithStatus(equipment, 'due-soon');
  const availableCount = countItemsWithStatus(equipment, 'available');

  const summaryItems = [
    { label: 'Total items', value: equipment.length },
    { label: 'Borrowed', value: borrowedCount },
    { label: 'Due soon', value: dueSoonCount },
    { label: 'Available', value: availableCount },
  ];

  const summaryElements = summaryItems.map((item) => {
    return (
      <SummaryMetric
        key={item.label}
        label={item.label}
        value={item.value}
      />
    );
  });

  return (
    <section className="equipment-summary" aria-label="Equipment summary">
      <ul>
        {summaryElements}
      </ul>
    </section>
  );
}
