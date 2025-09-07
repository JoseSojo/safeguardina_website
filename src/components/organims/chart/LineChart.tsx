import React from 'react';
import {
    LineChart,
    Line,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import type { ChartProps } from '../../../type/ui/chart/chart';
import Text from '../../atoms/text/text.atom';

const LineChartComponent: React.FC<ChartProps> = ({ data, dataKeys, title }) => {
    return (
        <div style={{ textAlign: 'center' }}>
            <Text as='h2' size='text-xl' weight='font-bold' color='primary' className='text-center'>{title}</Text>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    {/* ... (otros componentes como CartesianGrid, XAxis, etc.) */}
                    <Tooltip />
                    <Legend />
                    {dataKeys.map((key, index) => (
                        <Line
                            key={index}
                            type="monotone"
                            dataKey={key}
                            stroke={`hsl(${(index * 50) % 360}, 70%, 50%)`} // Color dinámico
                            strokeWidth={3} // Línea más gruesa
                            strokeDasharray={key === 'pv' ? "5 5" : ""} // Punteado para 'pv'
                            activeDot={{
                                r: 8, // Radio del punto activo
                                stroke: '#fff', // Color del borde del punto
                                strokeWidth: 2, // Grosor del borde
                                fill: `hsl(${(index * 50) % 360}, 70%, 50%)` // Color del punto
                            }}
                        />
                    ))}
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default LineChartComponent;
