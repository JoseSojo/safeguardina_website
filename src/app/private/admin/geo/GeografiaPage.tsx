import Text from "../../../../components/atoms/text/text.atom";
import CardLayout from "../../../../components/layout/card.layout";
import BarChartComponent from "../../../../components/organims/chart/BarChart";
import PieChartComponent from "../../../../components/organims/chart/PieChart";
import { useKpiData } from "../../../../infrastructure/hook/feature/region/geo/useKpiData";
import { useRegionsDistribution } from "../../../../infrastructure/hook/feature/region/geo/useRegionsDistribution";
import { useTopCitiesByUsers } from "../../../../infrastructure/hook/feature/region/geo/useTopCitiesByUsers";
import { useTopCountriesByUsers } from "../../../../infrastructure/hook/feature/region/geo/useTopCountriesByUsers";
import { useUsersDistributionByState } from "../../../../infrastructure/hook/feature/region/geo/useUsersDistributionByState";
import useAuthStore from "../../../../storage/auth/useAuthStorage";

export default function GeografiaPage() {

    const { token, user } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const kpiData = useKpiData(token);
    const topCountriesData = useTopCountriesByUsers(10, token); // Muestra los 10 principales
    const regionsData = useRegionsDistribution(token);
    const topCitiesData = useTopCitiesByUsers(10, token); // Muestra las 10 principales
    const stateDistributionData = useUsersDistributionByState('', token);

    // Muestra un estado de carga si alguna de las peticiones está en curso
    if (kpiData.loading || topCountriesData.loading || regionsData.loading || topCitiesData.loading || stateDistributionData.loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <div className="text-gray-600 text-lg">Cargando datos del dashboard...</div>
            </div>
        );
    }

    // Muestra un estado de error si alguna petición falló
    if (kpiData.error || topCountriesData.error || regionsData.error || topCitiesData.error || stateDistributionData.error) {

        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <div className="text-red-500 text-lg font-semibold">
                    Error al cargar los datos. Por favor, intente de nuevo más tarde.
                </div>
            </div>
        );
    }

    // Prepara los datos para los componentes de Recharts.
    const topCountriesChartData = topCountriesData.data?.map(item => ({
        name: item.name,
        users: item.users
    })) || [];

    const regionsChartData = regionsData.data?.map(item => ({
        name: item.name,
        value: item.count
    })) || [];

    const topCitiesChartData = topCitiesData.data?.map(item => ({
        name: `${item.name}, ${item.country.name}`,
        users: item._count.address
    })) || [];

    // const stateDistributionChartData = stateDistributionData.data?.map(item => ({
    //     name: item.name,
    //     users: item._count.address
    // })) || [];

    return (
        <>
            <div className="min-h-screen" data-theme="corporate">
                <div className="container mx-auto px-4 max-w-7xl">

                    <div className="flex justify-between items-center">
                        <Text as="h2" size="4xl" className="text-2xl" color="primary">Geografia</Text>
                    </div>


                    {/* Sección de Tarjetas (KPIs) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                        {kpiData.data && (
                            <>
                                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 transform hover:scale-105 transition-transform duration-300">
                                    <h4 className="text-md font-semibold text-gray-500">Total de Regiones</h4>
                                    <p className="text-4xl font-bold text-blue-600 mt-2">{kpiData.data.totalRegions}</p>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 transform hover:scale-105 transition-transform duration-300">
                                    <h4 className="text-md font-semibold text-gray-500">Total de Países</h4>
                                    <p className="text-4xl font-bold text-green-600 mt-2">{kpiData.data.totalCountries}</p>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 transform hover:scale-105 transition-transform duration-300">
                                    <h4 className="text-md font-semibold text-gray-500">Total de Ciudades</h4>
                                    <p className="text-4xl font-bold text-yellow-600 mt-2">{kpiData.data.totalCities}</p>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 transform hover:scale-105 transition-transform duration-300">
                                    <h4 className="text-md font-semibold text-gray-500">País con más Ciudades</h4>
                                    <p className="text-xl font-bold text-purple-600 mt-2">
                                        {kpiData.data.countryWithMostCities?.name || 'N/A'}
                                    </p>
                                    <p className="text-sm text-gray-500">({kpiData.data.countryWithMostCities?._count.cities || 0} ciudades)</p>
                                </div>
                            </>
                        )}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <CardLayout full header={<Text as="h2" size="xl" className="text-center font-bold">Top 10 Países por Usuarios</Text>}>{topCountriesChartData.length > 0 && (
                            <BarChartComponent
                                title=""
                                data={topCountriesChartData}
                                dataKeys={['users']}
                            />
                        )}
                        </CardLayout>

                        <CardLayout full header={<Text as="h2" size="xl" className="text-center font-bold">Top 10 Ciudades por Usuarios</Text>}>{topCitiesChartData.length > 0 && (
                            <BarChartComponent
                                title=""
                                data={topCitiesChartData}
                                dataKeys={['users']}
                            />
                        )}
                        </CardLayout>

                        <CardLayout full header={<Text as="h2" size="xl" className="text-center font-bold">Distribución de Países por Región</Text>}>{regionsChartData.length > 0 && (
                            <PieChartComponent
                                title=""
                                data={regionsChartData}
                                dataKey="value"
                                nameKey="name"
                            />
                        )}
                        </CardLayout>
                    </div>
                </div>
            </div>
        </>
    )
}
