import PieChartComponent from '../../../../components/organims/chart/PieChart';
import {
    useTotalRevenue,
    useCompletedTransactionsCount,
    useAverageTransactionValue,
    useTopSellingProducts,
    useProductsByCategory,
    useActiveSellersCount,
    useTopSellers,
    useTransactionStatusBreakdown,
} from '../../../../infrastructure/hook/feature/market/dashboard/marketplace.hooks';

// Componente para la Tarjeta de Métrica (Card)
const MetricCard = ({ title, value, isLoading, error }: any) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex-1 text-center">
        <h3 className="text-xl font-semibold text-gray-700">{title}</h3>
        {isLoading && <p className="text-gray-500">Cargando...</p>}
        {error && <p className="text-red-500">Error</p>}
        {!isLoading && !error && <p className="text-4xl font-bold text-blue-600 mt-2">${value}</p>}
    </div>
);

// Componente principal del Dashboard
export default function MarketplaceDashboard() {
    // Hooks para obtener las métricas
    const { data: revenue, loading: revenueLoading, error: revenueError } = useTotalRevenue();
    const { data: transactionsCount, loading: transactionsLoading, error: transactionsError } = useCompletedTransactionsCount();
    const { data: avgValue, loading: avgValueLoading, error: avgValueError } = useAverageTransactionValue();
    const { data: topProducts, loading: topProductsLoading } = useTopSellingProducts(8);
    const { data: productsByCategory, loading: productsByCategoryLoading } = useProductsByCategory();
    const { loading: sellersCountLoading } = useActiveSellersCount();
    const { data: topSellers, loading: topSellersLoading } = useTopSellers(5);
    const { data: transactionStatus, loading: transactionStatusLoading } = useTransactionStatusBreakdown();

    // Estado de carga global
    const isLoading = revenueLoading || transactionsLoading || avgValueLoading || topProductsLoading || productsByCategoryLoading || sellersCountLoading || topSellersLoading || transactionStatusLoading;

    if (isLoading) {
        return <div className="p-8 text-center text-gray-500">Cargando dashboard...</div>;
    }

    const transactionDataForChart = transactionStatus?.statusBreakdown.map(item => ({
        name: item.status,
        value: item._count._all,
    }));

    const productsByCategoryForChart = productsByCategory?.productsByCategory.map(item => ({
        name: item.categoryName,
        value: item.productCount,
    }));

    return (
        <div className="p-8 bg-gray-100 min-h-screen">
            <h1 className="text-4xl font-bold text-gray-800 mb-8">Dashboard del Marketplace</h1>

            {/* Sección 1: Métricas Financieras Clave */}
            <div className="flex gap-4 mb-8">
                <MetricCard
                    title="Ingresos Totales"
                    value={revenue?.totalRevenue.toFixed(2)}
                    isLoading={revenueLoading}
                    error={revenueError}
                />
                <MetricCard
                    title="Transacciones Completadas"
                    value={transactionsCount?.transactionCount}
                    isLoading={transactionsLoading}
                    error={transactionsError}
                />
                <MetricCard
                    title="Valor Promedio de la Transacción"
                    value={avgValue?.averageValue.toFixed(2)}
                    isLoading={avgValueLoading}
                    error={avgValueError}
                />
            </div>

            {/* Sección 2: Productos y Categorías (Gráficos) */}
            <div className="grid lg:grid-cols-3 gap-4 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md col-span-3">
                    <h2 className="text-xl font-semibold mb-4">Productos por Categoría</h2>
                    <PieChartComponent
                        title=""
                        data={productsByCategoryForChart as any}
                        dataKey="value"
                        nameKey="name"
                    />
                    {/* <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={productsByCategoryForChart}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={100}
                                fill="#8884d8"
                                label
                            >
                                {productsByCategoryForChart?.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer> */}
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md flex-1">
                    <h2 className="text-xl font-semibold mb-4">Estado de las Transacciones</h2>
                    <PieChartComponent
                        title=""
                        data={transactionDataForChart as any}
                        dataKey="value"
                        nameKey="name"
                    />
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md flex-1">
                    <h2 className="text-xl font-semibold mb-4">Top 5 Productos Más Vendidos</h2>
                    {topProducts && topProducts.topProducts.length > 0 ? (
                        <ul className="space-y-2">
                            {topProducts.topProducts.map((p, index) => (
                                <li key={index} className="flex justify-between items-center border-b pb-2 last:border-b-0">
                                    <span className="font-medium text-gray-700">{p.title}</span>
                                    <span className="text-sm text-gray-500">{p.totalUnitsSold} unidades</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-gray-500">No hay datos de productos.</p>
                    )}
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md flex-1">
                    <h2 className="text-xl font-semibold mb-4">Top 5 Vendedores</h2>
                    {topSellers && topSellers.length > 0 ? (
                        <ul className="space-y-2">
                            {topSellers.map((s: any, index: number) => (
                                <li key={index} className="flex justify-between items-center border-b pb-2 last:border-b-0">
                                    <span className="font-medium text-gray-700">Vendedor ID: {s.sellerId.substring(0, 8)}...</span>
                                    <span className="text-sm text-gray-500">{s._count._all} ventas</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-gray-500">No hay datos de vendedores.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

