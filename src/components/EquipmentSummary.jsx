import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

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
  const returnedCount = countItemsWithStatus(equipment, 'returned');
  const availableCount = countItemsWithStatus(equipment, 'available');

  const summaryItems = [
    { label: 'Total items', value: equipment.length },
    { label: 'Borrowed', value: borrowedCount },
    { label: 'Due soon', value: dueSoonCount },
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

  const chartCells = chartData.map((entry) => {
    return <Cell key={entry.name} fill={entry.color} />;
  });

  return (
    <section className="equipment-summary" aria-label="Equipment summary">
      <ul>
        {summaryElements}
      </ul>
      {chartData.length > 0 && (
        <ResponsiveContainer width="100%" height={160}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={68}
              dataKey="value"
            >
              {chartCells}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      )}
    </section>
  );
}
