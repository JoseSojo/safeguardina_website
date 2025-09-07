import { useUserSubscriptionStatusDistribution } from "../../../../../infrastructure/hook/feature/statictics/user-subcription/useUserSubscriptionStatusDistribution";
import useAuthStore from "../../../../../storage/auth/useAuthStorage";
import Text from "../../../../atoms/text/text.atom";
import CardLayout from "../../../../layout/card.layout";
import PieChartComponent from "../../../../organims/chart/PieChart";

interface Props {}

export default function PieChartUserSubscriptionStatusDistribution({}: Props) {
  const { token, user } = useAuthStore();
  if (!user || !token) return <Text>Loading...</Text>;
  const { data, loading, error } = useUserSubscriptionStatusDistribution({
    userId: user.id,
    token,
  });

  return (
        <CardLayout full>
            {loading && <Text>Loading...</Text>}
            {error && <Text>Error: {error}</Text>}
            {!loading && !error && data && data.length > 0 && (
                <PieChartComponent
                    data={
                        data.map((item) => ({
                            // Usamos el estado para la etiqueta
                            name: item.status,
                            // Usamos el conteo de suscripciones como el valor
                            value: item.count,
                        }))
                    }
                    dataKey="value"
                    nameKey="name"
                    title="Estado de suscripciones"
                />
            )}
        </CardLayout>
  );
}