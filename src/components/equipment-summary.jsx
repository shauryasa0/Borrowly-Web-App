import EquipmentStatusChart from './summary/equipment-status-chart';
import SummaryMetric from './summary/summary-metric';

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
  const returnedCount = countItemsWithStatus(equipment, 'returned');
  const availableCount = countItemsWithStatus(equipment, 'available');

  const summaryItems = [
    { label: 'Total items', value: equipment.length },
    { label: 'Borrowed', value: borrowedCount },
    { label: 'Due soon', value: dueSoonCount },
    { label: 'Returned', value: returnedCount },
    { label: 'Available', value: availableCount },
  ];

  const chartData = [
    { name: 'Borrowed', value: borrowedCount, color: '#f5d18a' },
    { name: 'Due Soon', value: dueSoonCount, color: '#f8d4c4' },
    { name: 'Returned', value: returnedCount, color: '#d9ecd4' },
    { name: 'Available', value: availableCount, color: '#d4eaf8' },
  ].filter((entry) => {
    return entry.value > 0;
  });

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
      <EquipmentStatusChart chartData={chartData} />
    </section>
  );
}
