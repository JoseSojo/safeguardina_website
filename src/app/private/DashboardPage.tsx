// import BasicMap from "../../components/feature/map/BasicMap";
import PieChartPaymentStatusData from "../../components/molecules/dashboard/statictics/payment/PieChartPaymentStatusData";
import CurrentSubscriptionProfile from "../../components/molecules/profile/CurrentSubscriptionProfile";
import CurrentWalletProfile from "../../components/molecules/profile/CurrentWalletProfile";
import AbstractList from "../../components/organims/dashboard/ABSTRACT/AbstractList";
import { SUBSCRIPTION_PAYMENT_PORTS } from "../../infrastructure/port/subscription.port";
import useAuthStore from "../../storage/auth/useAuthStorage";

export default function DashboardPage() {

    const { token, user } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    return (
        <div>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 my-6 ">
                <div className="col-span-2 gap-2 grid w-full">
                    <CurrentWalletProfile user={user} />
                    <AbstractList
                        fnCreate={() => { }}
                        fnUpdate={() => { }}
                        fnDelete={() => { }}
                        fnList={() => { }}
                        fnFicha={() => { }}
                        path={SUBSCRIPTION_PAYMENT_PORTS.findAll}
                    />
                </div>
                <CurrentSubscriptionProfile subscription={user.userSubscriptions[0]} />
                <PieChartPaymentStatusData />
            </div>
        </div>
    )
}
