import useSubscriptionPlans from "../../infrastructure/hook/feature/subscription/useSubscriptionPlan"
import useAuthStore from "../../storage/auth/useAuthStorage";
import { SubscriptionCard } from "../molecules/card/SubscriptionCardPlan";

export default function SubscriptionSections() {

    const { token, user } = useAuthStore();
    if (!user || !token) return <div></div>;
    const {
        data
    } = useSubscriptionPlans(token);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {
                data && data.map((plan, index) => {
                    return <SubscriptionCard 
                        key={index} 
                        plan={{
                            name: plan.name,
                            price: plan.price,
                            interval: plan.type === 'MONTHLY' ? 'month' : plan.type === 'TRIAL' ?  'trial' : 'year',
                            features: plan.features,
                            isCurrentPlan: plan.isActive,
                            isPopular: false,
                            color: 'primary'

                        }} 
                        />
                })  
            }
        </div>

    )
}
