import useAbstractList from "../../../../infrastructure/hook/useAbstractList";
import Button from "../../../atoms/button/button.atom";
import Text from "../../../atoms/text/text.atom";
import CardLayout from "../../../layout/card.layout";
import ActionsScreenList from "../../../molecules/dashboard/ActionsScreenList";
import { LoaderComponent } from "../../../molecules/LoaderComponent";
import AbstractActionList from "./AbstractActionList";

interface Props {
    path: string;
    query?: string
    title?: string;

    // actions: ActionsCrud,
    fnCreate: () => void,
    fnUpdate: (id: string) => void,
    fnDelete: (id: string) => void,
    fnList?: (filter: any) => void
    fnFicha?: (filter: any) => void
}

export default function AbstractList({ path, title, query, fnCreate, fnUpdate, fnFicha, fnDelete, fnList }: Props) {

    const {
        loading,
        data,
        header,
        formatText,
        actions,
        count,
        show,
        next,
        prev,
        skip,
        setParam,
        param
    } = useAbstractList(path, query);

    return <CardLayout full header={title ? <Text className="text-center" as="h2" size="lg" color="primary">{title}</Text> : null}>
        {
            loading
                ? <div>
                    <LoaderComponent />
                </div>
                : <div>

                    <div className="flex justify-end w-full items-center gap-3">
                        <input name="" onChange={(e) => setParam(e.target.value)} type="text" value={param} className="input border-lg max-w-md focus:outline-0" />
                        <ActionsScreenList executeCreate={fnCreate} actions={actions} />
                    </div>

                    {
                        data && data.length > 0 && <div className="overflow-x-auto">
                            <table className="table table-xs table-zebra gap-3">
                                <thead>
                                    <tr>
                                        {
                                            header && header.map((header, index: number) => {
                                                return <th key={index}>{header.label}</th>
                                            })
                                        }
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        data && data.length && data.map((item: any) => (
                                            <tr>
                                                {
                                                    header && header.map((header, index: number) => {
                                                        return <td key={index}>
                                                            {
                                                                header.format
                                                                    ? formatText(item, header.value, header.format)
                                                                    : <>{item[header.value]}</>
                                                            }
                                                        </td>
                                                    })
                                                }
                                                <td>
                                                    <AbstractActionList
                                                        id={item.id}
                                                        actions={actions}
                                                        fnUpdate={fnUpdate}
                                                        fnDelete={fnDelete}
                                                        fnList={fnList}
                                                        fnFicha={fnFicha}
                                                    />
                                                </td>
                                            </tr>
                                        )
                                        )
                                    }
                                </tbody>

                            </table>
                            <div className="flex w-full justify-end items-center gap-4 p-3">
                                {show.prev && <Button onClick={() => prev()} disabled={!show.prev} className="btn btn-primary">Anterior</Button>}
                                {count && <span className="text-gray-500 text-sm">{skip + data.length} de {count} resultados</span>}
                                {show.next && <Button onClick={() => next()} disabled={!show.next} className="btn btn-primary">Siguiente</Button>}
                            </div>
                        </div>
                    }
                </div>
                    
        }
    </CardLayout>
}
