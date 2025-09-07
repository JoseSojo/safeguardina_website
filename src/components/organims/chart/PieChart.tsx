import React from 'react';
import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer, Legend } from 'recharts';

interface ChartDataItem {
  name: string;
  value: number;
}

// El PieChartComponent solo necesita los datos, ya que no tiene ejes.
interface PieChartProps {
  data: ChartDataItem[];
  dataKey: string; // La clave del valor numérico que se va a graficar (por ejemplo, 'value').
  nameKey: string; // La clave del nombre o etiqueta (por ejemplo, 'name').
  title: string;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF19A0'];

const PieChartComponent: React.FC<PieChartProps> = ({ data, dataKey, nameKey, title }) => {
  return (
    <div style={{ textAlign: 'center' }}>
      <h3>{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey={dataKey}
            nameKey={nameKey}
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#8884d8"
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}-${entry.name}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PieChartComponent;