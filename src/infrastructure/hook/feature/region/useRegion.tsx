import { useState } from "react";
import useAuthStore from "../../../../storage/auth/useAuthStorage";
import UIService from "../../../service/ui/ui.service";

const service = new UIService();

export default function useRegion() {

    const { token } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [region, setRegion] = useState<any>(null);
    const [country, setCountry] = useState<any>(null);
    const [state, setState] = useState<any>(null);
    const [city, setCity] = useState<any>(null);

    const [ids, setIds] = useState({
        country: '',
        state: '',
        city: '',
        region: '',
    })

    const getRegion = async (skip:number, take:number, param:string) => {
        setLoading(true);
        const response = await service.getOptionsSelect('REGION', `${token}`, `?skip=${skip}&take=${take}&param=${param}`);
        setRegion(response);
    }

    const getCountry = async (skip:number, take:number, param:string, id: string) => {
        setLoading(true);
        const response = await service.getOptionsSelect('COUNTRY', `${token}`, `?skip=${skip}&take=${take}&param=${param}&regionId=${id}`);
        setCountry(response);
    }

    const getState = async (skip:number, take:number, param:string, id: string) => {
        setLoading(true);
        const response = await service.getOptionsSelect('STATE', `${token}`, `?skip=${skip}&take=${take}&param=${param}&countryId=${id}`);
        setState(response);
    }

    const getCity = async (skip:number, take:number, param:string, id: string) => {
        setLoading(true);
        const response = await service.getOptionsSelect('CITY', `${token}`, `?skip=${skip}&take=${take}&param=${param}&stateId=${id}`);
        setCity(response);
    }

    return {
        getRegion,
        getCountry,
        getState,
        getCity,
        region,
        country,
        state,
        city,
        loading,
        ids,
        setIds
    }
}
