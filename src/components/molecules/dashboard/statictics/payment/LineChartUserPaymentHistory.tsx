import { useUserPaymentHistory } from "../../../../../infrastructure/hook/feature/statictics/user-payment/useUserPaymentHistory";
import useAuthStore from "../../../../../storage/auth/useAuthStorage";
import CardLayout from "../../../../layout/card.layout";
import LineChartComponent from "../../../../organims/chart/LineChart";

interface Props { }

export default function LineChartUserPaymentHistory({ }: Props) {

    const { token, user } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;
    const { payments, loading, error } = useUserPaymentHistory({ userId: user.id, token });

    return (
        <CardLayout full>
            {loading && <div>Loading...</div>}
            {error && <div>Error: {error}</div>}
            {!loading && !error && payments && payments.length > 0 &&
                <LineChartComponent
                    data={
                        payments.map(payment => ({
                            // Usamos la fecha formateada para la clave 'name'
                            name: new Date(payment.paidAt).toLocaleDateString(),
                            // Mantemos 'amount' como la clave para graficar
                            amount: payment.amount,
                            // Puedes agregar otras claves si las necesitas en el Tooltip
                            status: payment.status
                        }))
                    }
                    dataKeys={['amount', 'status']}
                    title="Historial de pagos"
                />
            }
        </CardLayout>
    )
}
