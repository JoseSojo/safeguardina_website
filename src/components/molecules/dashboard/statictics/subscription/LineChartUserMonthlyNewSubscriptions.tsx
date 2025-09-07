import { useUserMonthlyNewSubscriptions } from "../../../../../infrastructure/hook/feature/statictics/user-subcription/useUserMonthlyNewSubscriptions";
import useAuthStore from "../../../../../storage/auth/useAuthStorage";
import Text from "../../../../atoms/text/text.atom";
import CardLayout from "../../../../layout/card.layout";
import LineChartComponent from "../../../../organims/chart/LineChart";

interface Props { }

export default function LineChartUserMonthlyNewSubscriptions({ }: Props) {
    const { token, user } = useAuthStore();
    if (!user || !token) return <Text>Loading...</Text>;
    const { data, loading, error } = useUserMonthlyNewSubscriptions({
        userId: user.id,
        token,
    });

    return (
        <CardLayout full>
            {loading && <Text>Loading...</Text>}
            {error && <Text>Error: {error}</Text>}
            {!loading && !error && data && data.length > 0 && (
                <LineChartComponent
                    data={
                        data.map((item: any) => ({
                            // Usamos el mes para la clave 'name'
                            name: item.month,
                            // Usamos el conteo como la clave para graficar
                            count: item.count,
                        }))
                    }
                    dataKeys={['count']}
                    title="Nuevas suscripciones por mes"
                />
            )}
        </CardLayout>
    );
}