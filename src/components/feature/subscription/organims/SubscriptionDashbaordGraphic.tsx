import React from 'react';
import BarChartComponent from '../../../organims/chart/BarChart';
import { useChartRevenueTrend, useChartSubscriptionsByPlan } from '../../../../infrastructure/hook/feature/subscription/admin/useChartsSubscriptionDashboard';
import PieChartComponent from '../../../organims/chart/PieChart';

/**
 * Componente que envuelve un gráfico para manejar los estados de carga y error.
 * @param title Título del gráfico.
 * @param loading Estado de carga.
 * @param error Objeto de error.
 * @param children El componente del gráfico a renderizar cuando los datos están listos.
 */
const ChartWrapper: React.FC<{ title: string, loading: boolean, error: Error | null, children: React.ReactNode }> = ({ title, loading, error, children }) => {
    if (loading) {
        return (
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 flex flex-col items-center justify-center" style={{ height: 400 }}>
                <h3 className="text-lg font-bold text-gray-800 text-center mb-4">{title}</h3>
                <p className="text-gray-500 animate-pulse">Cargando datos...</p>
            </div>
        );
    }
    if (error) {
        return (
            <div className="bg-white p-6 rounded-xl shadow-lg border border-red-200 flex flex-col items-center justify-center" style={{ height: 400 }}>
                <h3 className="text-lg font-bold text-red-600 text-center mb-4">{title}</h3>
                <p className="text-red-500">Error al cargar el gráfico.</p>
                <p className="text-sm text-red-400 mt-2">{error.message}</p>
            </div>
        );
    }
    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 flex flex-col" style={{ height: 400 }}>
            <h3 className="text-lg font-bold text-gray-800 text-center mb-4">{title}</h3>
            {children}
        </div>
    );
};


const RevenueTrendChart: React.FC = () => {
    const { data, loading, error } = useChartRevenueTrend('month');

    return (
        <ChartWrapper title="Tendencia de Ingresos y Suscripciones" loading={loading} error={error}>
            {data && <BarChartComponent data={data.data} dataKeys={['Ingresos', 'Suscripciones']} title="" />}
        </ChartWrapper>
    );
};

// const GrowthComparisonChart: React.FC = () => {
//     const { data, loading, error } = useChartGrowthComparison();

//     return (
//         <ChartWrapper title="Comparación de Crecimiento" loading={loading} error={error}>
//             {data && <LineChartComponent data={data.data} dataKeys={['UsuariosActivos', 'NuevosUsuarios']} title="" />}
//         </ChartWrapper>
//     );
// };


const SubscriptionsByPlanChart: React.FC = () => {
    const { data, loading, error } = useChartSubscriptionsByPlan();
    return (
        <ChartWrapper title="Distribución de Suscripciones por Plan" loading={loading} error={error}>
            {data && <PieChartComponent data={data.data} dataKey="value" nameKey="name" title="" />}
        </ChartWrapper>
    );
};

/**
 * Componente principal para el Dashboard de Gráficos.
 * Agrupa y muestra los componentes de gráficos independientes.
 */
const ChartDashboardSubscription: React.FC = () => {
  return (
    <div className="font-sans bg-gray-100 p-8 rounded-2xl">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-6">Gráficos de Suscripciones y Uso</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RevenueTrendChart />
        {/* <GrowthComparisonChart /> */}
        <SubscriptionsByPlanChart />
      </div>
    </div>
  );
};

export default ChartDashboardSubscription;
