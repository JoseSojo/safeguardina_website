import Text from "../../../components/atoms/text/text.atom";
import CardTitleValue from "../../../components/molecules/dashboard/card/CardTitleValue";
import LineChartUserPaymentHistory from "../../../components/molecules/dashboard/statictics/payment/LineChartUserPaymentHistory";
import PieChartPaymentStatusData from "../../../components/molecules/dashboard/statictics/payment/PieChartPaymentStatusData";
import CurrentWalletProfile from "../../../components/molecules/profile/CurrentWalletProfile";
import AbstractCrud from "../../../components/organims/dashboard/ABSTRACT/AbstractCrud";
import { useUserPaymentTotals } from "../../../infrastructure/hook/feature/statictics/user-payment/useUserPaymentTotals";
import { SUBSCRIPTION_PAYMENT_PORTS } from "../../../infrastructure/port/subscription.port";
import useAuthStore from "../../../storage/auth/useAuthStorage";

export default function WalletPage() {

    const { token, user } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const { data: paymentTotalsData, loading: loadingPaymentTotals,} = useUserPaymentTotals({ userId: user.id, token });

    return (
        <div>
            <div className="flex justify-between items-center">
                <Text as="h2" size="4xl" className="text-2xl" color="primary">Billetera</Text>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-6 ">
                <CurrentWalletProfile user={user} />

                <div className="lg:col-span-2 grid lg:grid-cols-3 gap-6">
                    <CardTitleValue loading={loadingPaymentTotals} title="Total de Completado" value={`${paymentTotalsData?.totalCompleted} $`} />
                    <CardTitleValue loading={loadingPaymentTotals} title="Total de Pendiente" value={`${paymentTotalsData?.totalPending} $`} />
                    <CardTitleValue loading={loadingPaymentTotals} title="Total de Fallido" value={`${paymentTotalsData?.totalFailed} $`} />
                </div>
            </div>

            <AbstractCrud
                actions={{ create: true, update: false, delete: false, list: true }}
                path={{
                    list: SUBSCRIPTION_PAYMENT_PORTS.findAll,
                    create: {
                        form: 'subscription-by-payment-create',
                        path: SUBSCRIPTION_PAYMENT_PORTS.create,
                    },
                    update: SUBSCRIPTION_PAYMENT_PORTS.update(''),
                    delete: SUBSCRIPTION_PAYMENT_PORTS.delete(''),
                    findById: SUBSCRIPTION_PAYMENT_PORTS.findById(''),
                }}
                actionCreate={() => {}}
                title="Historial de pagos"
            />

            <div className="mb-5 grid lg:grid-cols-2 gap-6">
                <LineChartUserPaymentHistory />
                <PieChartPaymentStatusData />
            </div>
        </div>
    )
}
