import Text from "../../../atoms/text/text.atom";

interface Props {
    executeDelete: () => void;
    close: () => void;
}

export default function AbstractDelete({ executeDelete, close }: Props) {

    const DeleteExecute = () => {
        executeDelete();
    }

    return (
        <div className="flex flex-col gap-2">
            <div className="text-center">
                <Text as="h2" color="gray-700" className="text-lg">Seguro que desea eliminar el registro?</Text>
            </div>
            <div className="flex justify-end items-center gap-2">
                <button className="btn btn-error" onClick={DeleteExecute}>Borrar</button>
                <button className="btn" onClick={close}>Cancelar</button>
            </div>
        </div>
    )
}
