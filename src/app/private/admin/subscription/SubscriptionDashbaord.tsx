import ChartDashboardSubscription from "../../../../components/feature/subscription/organims/SubscriptionDashbaordGraphic";
import KpiSubscriptionDashboard from "../../../../components/feature/subscription/organims/SubscriptionDashboardKpis";
import SubscriptionDashboardTables from "../../../../components/feature/subscription/organims/SubscriptionDashboardTables";

export default function SubscriptionDashbaord() {
    
    return (
        <div>
            <KpiSubscriptionDashboard />
            <ChartDashboardSubscription />
            <SubscriptionDashboardTables />
            {/* <ChartDashboard /> */}
        </div>
    )
}
