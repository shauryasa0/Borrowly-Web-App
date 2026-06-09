import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

export default function EquipmentStatusChart(props) {
  const chartCells = props.chartData.map((entry) => {
    return <Cell key={entry.name} fill={entry.color} />;
  });

  if (props.chartData.length === 0) {
    return null;
  }

  return (
    <div aria-hidden="true">
      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie
            data={props.chartData}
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
    </div>
  );
}
