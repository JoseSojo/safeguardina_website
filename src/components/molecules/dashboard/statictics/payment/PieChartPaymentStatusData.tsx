import { useUserPaymentStatus } from "../../../../../infrastructure/hook/feature/statictics/user-payment/useUserPaymentStatus";
import useAuthStore from "../../../../../storage/auth/useAuthStorage";
import CardLayout from "../../../../layout/card.layout";
import PieChartComponent from "../../../../organims/chart/PieChart";

interface Props { }

export default function PieChartPaymentStatusData({ }: Props) {


    const { token, user } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;
    const { data: paymentStatusData, loading: loadingPaymentStatus, error: errorPaymentStatus } = useUserPaymentStatus({ userId: user.id, token });


    return (
        <CardLayout full>
            {loadingPaymentStatus && <div>Loading...</div>}
            {errorPaymentStatus && <div>Error: {errorPaymentStatus}</div>}
            {!loadingPaymentStatus && !errorPaymentStatus && paymentStatusData && paymentStatusData.length > 0 &&

                <PieChartComponent
                    data={
                        paymentStatusData.map(item => ({
                            name: item.status,
                            value: item.count,
                        }))
                    }
                    dataKey="value" // Le indicamos al gráfico que el valor es la clave 'value'
                    nameKey="name"  // Y que la etiqueta es la clave 'name'
                    title="Distribución de Estados de Pago"
                />
            }
        </CardLayout>
    )
}
