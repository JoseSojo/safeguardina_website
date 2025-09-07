import PieChartUserSubscriptionPlanDistribution from "../../../components/molecules/dashboard/statictics/subscription/PieChartUserSubscriptionPlanDistribution";
import PieChartUserSubscriptionStatusDistribution from "../../../components/molecules/dashboard/statictics/subscription/PieChartUserSubscriptionStatusDistribution";
import CurrentSubscriptionProfile from "../../../components/molecules/profile/CurrentSubscriptionProfile";
import AbstractList from "../../../components/organims/dashboard/ABSTRACT/AbstractList";
import { SUBSCRIPTION_USER_PORTS } from "../../../infrastructure/port/subscription.port";
import useAuthStore from "../../../storage/auth/useAuthStorage";

export default function SubscriptionPage() {

    const { user } = useAuthStore();
    if (!user) return <div>Loading...</div>;

    return (
        <div className="min-h-screen" data-theme="corporate">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Header del perfil */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-6 ">
                    <CurrentSubscriptionProfile subscription={user.userSubscriptions[0]} />

                    <PieChartUserSubscriptionPlanDistribution />
                    <PieChartUserSubscriptionStatusDistribution />
                </div>

                {/* Grid principal */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-6 ">
                    <AbstractList 
                        fnCreate={()=>{}}
                        fnDelete={()=>{}}
                        fnUpdate={()=>{}}
                        fnList={()=>{}} 
                        title="Historial de suscripciones" 
                        path={SUBSCRIPTION_USER_PORTS.findAll}
                        />
                    <AbstractList 
                        fnCreate={()=>{}}
                        fnDelete={()=>{}}
                        fnUpdate={()=>{}}
                        fnList={()=>{}} 
                        title="Historial de pre subscriptions" 
                        path={SUBSCRIPTION_USER_PORTS.findPreAll} 
                        />
                </div>
            </div>
        </div>
    )
}