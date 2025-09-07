import { useParams } from "@tanstack/react-router";
import Text from "../../../../../components/atoms/text/text.atom";
import useAuthStore from "../../../../../storage/auth/useAuthStorage";
import { useCityFicha } from "../../../../../infrastructure/hook/feature/region/ficha/useCityFicha";
import CardLayout from "../../../../../components/layout/card.layout";
import LocationMap from "../../../../../components/feature/map/LocationMap";

export default function CityFichaPage() {
    const { id } = useParams({ from: '/dashboard/admin/geo/city/$id' });

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const { data } = useCityFicha(id);


    return (
        <CardLayout full>           
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex justify-between items-center flex-col">
                    <Text as="h2" size="4xl" className="text-2xl" color="primary">Ciudades <strong>{data?.name}</strong></Text>
                    <ul className="list-disc">
                        <li>Direcciones: <strong>{data?._count.address}</strong></li>
                        <li>Estado: <strong>{data?.state.name}</strong></li>
                        <li>Pais: <strong>{data?.country.name}</strong></li>
                        <li>Region: <strong>{data?.country.regionRelation.name}</strong></li>
                    </ul>
                </div>
            </div>

            {
                data?.latitude && data?.longitude &&
                <LocationMap latitude={data?.latitude} longitude={data?.longitude} />
            }
        </CardLayout>
    )
}
