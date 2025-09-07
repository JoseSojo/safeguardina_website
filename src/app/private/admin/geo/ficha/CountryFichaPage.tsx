import { useNavigate, useParams } from "@tanstack/react-router";
import useAuthStore from "../../../../../storage/auth/useAuthStorage";
import { useCountryFicha } from "../../../../../infrastructure/hook/feature/region/ficha/useCountryFicha";
import AbstractList from "../../../../../components/organims/dashboard/ABSTRACT/AbstractList";
import { GEO_PORTS } from "../../../../../infrastructure/port/geo.port";
import Text from "../../../../../components/atoms/text/text.atom";
import CardLayout from "../../../../../components/layout/card.layout";
import LocationMap from "../../../../../components/feature/map/LocationMap";

export default function CountryFichaPage() {
    const { id } = useParams({ from: '/dashboard/admin/geo/country/$id' });

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const { data } = useCountryFicha(id);
    const navigate = useNavigate();

    const handleFicha = (id: string) => {
        navigate({ to: `/dashboard/admin/geo/state/${id}` });
    }

    return (
        <CardLayout full>
            <div className="container mx-auto px-4 max-w-7xl">

                <div className="flex justify-between items-center flex-col">
                    <Text as="h2" size="4xl" className="text-2xl" color="primary">Pais <strong>{data?.name}</strong></Text>
                    <ul className="list-disc">
                        { data && data.regionRelation && <li>Region: <strong>{data?.regionRelation.name}</strong></li>}
                        { data && data._count && <li>Estados: <strong>{data?._count.states}</strong></li>}
                        { data && data._count && <li>Ciudades: <strong>{data?._count.cities}</strong></li>}
                    </ul>
                </div>

                <div className="grid grid-cols-1 gap-6 my-6 ">
                    <AbstractList
                        fnFicha={handleFicha}
                        fnUpdate={() => { }}
                        fnDelete={() => { }}
                        fnList={() => { }}
                        fnCreate={() => { }}
                        path={GEO_PORTS.states.findAll}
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
