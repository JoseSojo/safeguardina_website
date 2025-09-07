import { useNavigate, useParams } from "@tanstack/react-router";
import AbstractList from "../../../../../components/organims/dashboard/ABSTRACT/AbstractList";
import Text from "../../../../../components/atoms/text/text.atom";
import useAuthStore from "../../../../../storage/auth/useAuthStorage";
import { GEO_PORTS } from "../../../../../infrastructure/port/geo.port";
import { useStateFicha } from "../../../../../infrastructure/hook/feature/region/ficha/useStateFicha";
import LocationMap from "../../../../../components/feature/map/LocationMap";
import CardLayout from "../../../../../components/layout/card.layout";

export default function StateFichaPage() {
    const { id } = useParams({ from: '/dashboard/admin/geo/state/$id' });

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const { data } = useStateFicha(id);
    const navigate = useNavigate();

    const handleFicha = (id: string) => {
        navigate({ to: `/dashboard/admin/geo/city/${id}` });
    }

    return (
        <CardLayout full>
            <div className="container mx-auto px-4 max-w-7xl">

                <div className="flex justify-between items-center flex-col">
                    <Text as="h2" size="4xl" className="text-2xl" color="primary">Estado <strong>{data?.name}</strong></Text>
                    <ul className="list-disc">
                        {/* <li>Region: <strong>{data?.}</strong></li> */}
                        <li>Direcciones: <strong>{data?._count.address}</strong></li>
                        <li>Ciudades: <strong>{data?._count.cities}</strong></li>
                        <li>Pais: <strong>{data?.country.name}</strong></li>
                        <li>Region: <strong>{data?.country.regionRelation.name}</strong></li>
                    </ul>
                </div>

                <div className="grid grid-cols-1 gap-6 my-6 ">
                    <AbstractList
                        fnFicha={handleFicha}
                        fnUpdate={() => { }}
                        fnDelete={() => { }}
                        fnList={() => { }}
                        fnCreate={() => { }}
                        path={GEO_PORTS.cities.findAll}
                        query={`id=${id}`}
                    />
                </div>


            </div>

            {
                data?.latitude && data?.longitude &&
                <LocationMap latitude={data?.latitude} longitude={data?.longitude} />
            }
        </CardLayout>
    )
}
