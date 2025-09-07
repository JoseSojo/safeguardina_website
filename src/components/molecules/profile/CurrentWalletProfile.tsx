import { CreditCard } from "lucide-react";
import type { User } from "../../../type/feature/user/user";
import CardLayout from "../../layout/card.layout";
// import Button from "../../atoms/button/button.atom";
import { useState } from "react";
import ModalLayout from "../../layout/ModalLayout";

interface Props {
    user: User;
}

export default function CurrentWalletProfile({ user }: Props) {

    const [modalDetails, setModalDetails] = useState(false);
    const [modalAddBalance, setModalAddBalance] = useState(false);

    if (!user.wallet) {
        return (
            <></>
        )
    }

    return (
        <>

            {
                modalDetails && <ModalLayout isOpen={modalDetails} onClose={() => setModalDetails(false)} title="Detalles de la Cartera">
                    <div>here</div>
                </ModalLayout>
            }

            {
                modalAddBalance && <ModalLayout isOpen={modalAddBalance} onClose={() => setModalAddBalance(false)} title="Reportar pago">
                    <div>here</div>
                </ModalLayout>
            }

            <CardLayout full>
                <h2 className="card-title text-2xl h-full flex items-center gap-2">
                    Mi Cartera
                </h2>

                <div className="space-y-4">
                    <div>
                        <p className="text-sm opacity-70 flex gap-3">
                            <CreditCard className="w-5 h-5" />
                            Saldo Disponible
                        </p>
                        <p className="text-4xl font-bold">${user.wallet.balance}</p>
                        {/* <p className="text-sm opacity-70">{user.wallet.}</p> */}
                    </div>
                </div>
            </CardLayout>
        </>
    )
}

