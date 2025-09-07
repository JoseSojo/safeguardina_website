
interface Props {
    title: string;
    value: string;
    loading?: boolean;
}

export default function CardTitleValue({ title, value, loading }: Props) {
    return (
        <div className="rounded-lg bg-slate-900 p-3 flex items-center justify-center flex-col">
            {
                loading
                    ?
                    <span className="text-xs font-medium text-slate-400">Cargando...</span>
                    : <>
                        <p className="text-sm font-medium text-slate-400">{title}</p>
                        <p className="text-4xl font-semibold text-white">{value}</p></>
            }
        </div>
    )
}
