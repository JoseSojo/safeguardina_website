import AddressDataProfile from "../../components/molecules/profile/AddressDataProfile";
import ContactDataProfile from "../../components/molecules/profile/ContactDataProfile";
import CurrentSubscriptionProfile from "../../components/molecules/profile/CurrentSubscriptionProfile";
import CurrentWalletProfile from "../../components/molecules/profile/CurrentWalletProfile";
import GraphicHistorySessionProfile from "../../components/molecules/profile/GraphicHistorySessionProfile";
// import ListPaymentProfile from "../../components/molecules/profile/ListPaymentProfile";
import MyDataProfile from "../../components/molecules/profile/MyDataProfile";
import useAuthStore from "../../storage/auth/useAuthStorage";

export default function ProfilePage() {
    const { user } = useAuthStore();

    if (!user) return <div>Loading...</div>;

    return (
        <div className="min-h-screen" data-theme="corporate">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Header del perfil */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-6 ">
                    <div className="col-span-2">
                        <MyDataProfile />
                    </div>
                    {
                        user.wallet &&
                        <CurrentWalletProfile user={user} />
                    }
                </div>

                {/* Grid principal */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-6 ">
                    {/* Información de contacto */}
                    <div className="lg:col-span-1">
                        <GraphicHistorySessionProfile />
                    </div>

                    {/* Suscripción */}
                    {user.userSubscriptions[0] &&
                        <div className="lg:col-span-1">
                            <CurrentSubscriptionProfile subscription={user.userSubscriptions[0]} />
                        </div>
                    }

                    {/* Wallet */}
                    <div className="lg:col-span-1 grid gap-6">
                        <AddressDataProfile user={user} />
                        <ContactDataProfile user={user} />
                    </div>


                </div>

                {/* Métodos de pago */}
                {/* <div className="mb-6">
                    <PaymentMethods paymentMethods={mockPaymentMethods} />
                </div> */}
            </div>
        </div>
    )
}
