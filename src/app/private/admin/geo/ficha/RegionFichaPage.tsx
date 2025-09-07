import { useNavigate, useParams } from "@tanstack/react-router";
import useAuthStore from "../../../../../storage/auth/useAuthStorage";
import Text from "../../../../../components/atoms/text/text.atom";
import AbstractList from "../../../../../components/organims/dashboard/ABSTRACT/AbstractList";
import { GEO_PORTS } from "../../../../../infrastructure/port/geo.port";
import { useRegionFicha } from "../../../../../infrastructure/hook/feature/region/ficha/useRegionFicha";
import CardLayout from "../../../../../components/layout/card.layout";

export default function RegionFichaPage() {
    const { id } = useParams({ from: '/dashboard/admin/geo/region/$id' });

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const { data } = useRegionFicha(id);

    const navigate = useNavigate();

    const handleFicha = (id: string) => {
        navigate({ to: `/dashboard/admin/geo/country/${id}` });
    }

    return (
        <CardLayout full>
            <div className="container mx-auto px-4 max-w-7xl">

                <div className="flex justify-between items-center flex-col">
                    <Text as="h2" size="4xl" className="text-2xl" color="primary">Region <strong>{data?.name}</strong></Text>
                    <ul className="list-disc ml-6">
                        <li>Países: <strong>{data?._count.countries}</strong></li>
                    </ul>
                </div>

                <div className="grid grid-cols-1 gap-6 my-6 ">
                    <AbstractList
                        fnFicha={handleFicha}
                        fnUpdate={() => { }}
                        fnDelete={() => { }}
                        fnList={() => { }}
                        fnCreate={() => { }}
                        path={GEO_PORTS.countries.findAll}
                        query={`id=${id}`}
                    />
                </div>


            </div>
        </CardLayout>
    )
}
