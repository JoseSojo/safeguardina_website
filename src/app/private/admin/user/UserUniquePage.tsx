import { useParams } from "@tanstack/react-router"
import useAuthStore from "../../../../storage/auth/useAuthStorage";
import useUser from "./useUser";
import CrudLayout from "../../../../components/layout/CrudLayout";
import { useEffect } from "react";
import UserDataProfile from "../../../../components/molecules/profile/no-action/UserDataProfile";
import CurrentWalletProfile from "../../../../components/molecules/profile/CurrentWalletProfile";
import GraphicHistorySessionProfile from "../../../../components/molecules/profile/GraphicHistorySessionProfile";
import CurrentSubscriptionProfile from "../../../../components/molecules/profile/CurrentSubscriptionProfile";
import AddressDataProfile from "../../../../components/molecules/profile/AddressDataProfile";
import ContactDataProfile from "../../../../components/molecules/profile/ContactDataProfile";

export default function UserUniquePage() {
    const { id } = useParams({ from: '/dashboard/admin/user/$id' });

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const { Loading, unique, getById } = useUser(token);

    useEffect(() => {
        getById(id);
    }, [id]);

    return <>
        <CrudLayout title="">
            {
                Loading && <div>Loading...</div>
            }
            {
                unique &&
                <>
                    <div className="min-h-screen" data-theme="corporate">
                        <div className="container mx-auto px-4 max-w-7xl">
                            {/* Header del perfil */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-6 ">
                                <div className="col-span-2">
                                    {unique.email}
                                    <UserDataProfile user={unique} />
                                </div>
                                {
                                    unique.wallet &&
                                    <CurrentWalletProfile user={unique} />
                                }
                            </div>

                            {/* Grid principal */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-6 ">
                                {/* Información de contacto */}
                                <div className="lg:col-span-1">
                                    <GraphicHistorySessionProfile />
                                </div>

                                {/* Suscripción */}
                                {unique.userSubscriptions[0] &&
                                    <div className="lg:col-span-1">
                                        <CurrentSubscriptionProfile subscription={unique.userSubscriptions[0]} />
                                    </div>
                                }

                                {/* Wallet */}
                                <div className="lg:col-span-1 grid gap-6">
                                    <AddressDataProfile user={unique} />
                                    <ContactDataProfile user={unique} />
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            }
        </CrudLayout>
    </>

}
