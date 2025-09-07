import { useEffect, useState, type FormEvent } from "react";
import Button from "../../atoms/button/button.atom";
import FieldMolecule from "./field.molecule";
import useRegion from "../../../infrastructure/hook/feature/region/useRegion";
import SelectOptions from "./SelectOptions";
import useFormHandle from "../../../infrastructure/hook/native/useFormHandle";

interface Props {
    submitPath: string;
    close?: () => void;
    type?: 'post' | 'put' | 'delete';
}

export default function CustomFormAddress({ submitPath, close, type }: Props) {

    const { handleSubmitByPath } = useFormHandle({ portId: '' });
    // const [currnetFields, setCurrentFields] = useState<AllFieldFormType[]>([]);
    const [street, setStreet] = useState('');
    const [param, setParam] = useState('');
    const [skip] = useState(0);
    const [take] = useState(50);

    const {
        getRegion, region,
        getCountry, country,
        getState, state,
        getCity, city,
        ids, setIds,
        loading
    } = useRegion();

    const handleChange = (e: { value: string, name: string, label: string }) => {
        if (e.name === 'region') {
            setIds({
                country: '',
                state: '',
                city: '',
                region: e.value
            });
            getCountry(skip, take, param, e.value);
        }

        if (e.name === 'country') {
            setIds({
                country: e.value,
                state: '',
                city: '',
                region: ids.region
            })
            getState(skip, take, param, e.value);
        }

        if (e.name === 'state') {
            setIds({
                country: ids.country,
                state: e.value,
                city: '',
                region: ids.region
            })
            getCity(skip, take, param, e.value);
        }

        if (e.name === 'city') {
            setIds({
                country: ids.country,
                state: ids.state,
                city: e.value,
                region: ids.region
            })
        }
    }

    const handleInternalSubmit = (e: FormEvent) => {
        e.preventDefault();
        handleSubmitByPath(
            submitPath,
            type,
            async () => {
                if (close) close();
            },
            {
                street,
                city: ids.city,
                state: ids.state,
                country: ids.country,                
            }
        )
    }

    useEffect(() => { getRegion(skip, take, param) }, [])

    return (
        <form onSubmit={handleInternalSubmit} className="w-full grid grid-cols-2 gap-5">
            <FieldMolecule label={'Region'} className={`grid col-span-1`}>
                {loading
                    ? <SelectOptions setParam={(pr: string) => setParam(pr)} options={region} name={'region'} handleChange={handleChange} label={'Region'} />
                    : <>Cargando Regiones...</>
                }
            </FieldMolecule>

            {
                region && ids.region &&
                <FieldMolecule label={'Country'} className={`grid col-span-1`}>
                    {loading
                        ? <SelectOptions setParam={(pr: string) => setParam(pr)} options={country} name={'country'} handleChange={handleChange} label={'Country'} />
                        : <>Cargando Paies...</>
                    }
                </FieldMolecule>
            }

            {
                country && ids.country &&
                <FieldMolecule label={'State'} className={`grid col-span-1`}>
                    {loading
                        ? <SelectOptions setParam={(pr: string) => setParam(pr)} options={state} name={'state'} handleChange={handleChange} label={'State'} />
                        : <>Cargando Estados...</>
                    }
                </FieldMolecule>
            }

            {
                state && ids.state &&
                <FieldMolecule label={'City'} className={`grid col-span-1`}>
                    {loading
                        ? <SelectOptions setParam={(pr: string) => setParam(pr)} options={city} name={'city'} handleChange={handleChange} label={'City'} />
                        : <>Cargando Ciudades...</>
                    }
                </FieldMolecule>
            }

            {
                city && ids.city &&
                <FieldMolecule label={'Street'} className={`grid col-span-1`}>
                    <textarea onChange={(e) => setStreet(e.target.value)}></textarea>
                </FieldMolecule>
            }

            <div className="col-span-2 flex justify-end px-3 my-3">
                <Button type="submit" className="px-3 py-2 rounded-md w-auto">
                    enviar
                </Button>
            </div>
        </form>
    )
}
