import { useState } from "react";
import Text from "../../../../components/atoms/text/text.atom";
import AbstractList from "../../../../components/organims/dashboard/ABSTRACT/AbstractList";
import useAuthStore from "../../../../storage/auth/useAuthStorage";
import ModalLayout from "../../../../components/layout/ModalLayout";
import { GEO_PORTS } from "../../../../infrastructure/port/geo.port";
import { useNavigate } from "@tanstack/react-router";

export default function CountryPage() {

    const [modalFicha, setModalFicha] = useState(false);

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const navigate = useNavigate();

    const handleFicha = (id: string) => {
        navigate({ to: `/dashboard/admin/geo/country/${id}` });
    }

    return (
        <>
            {
                modalFicha && <ModalLayout isOpen={modalFicha} onClose={() => setModalFicha(false)} title="Ficha">
                    <>ficha</>
                </ModalLayout>
            }
            <div className="min-h-screen" data-theme="corporate">
                <div className="container mx-auto px-4 max-w-7xl">

                    <div className="flex justify-between items-center">
                        <Text as="h2" size="4xl" className="text-2xl" color="primary">Paises</Text>
                    </div>

                    <div className="grid grid-cols-1 gap-6 my-6 ">
                        <AbstractList
                            fnFicha={handleFicha}
                            fnUpdate={() => { }}
                            fnDelete={() => { }}
                            fnList={() => { }}
                            fnCreate={() => { }}
                            path={GEO_PORTS.countries.findAll}
                        />
                    </div>


                </div>
            </div>
        </>
    )
}