
interface Props {
    header?: React.ReactNode | null;
    footer?: React.ReactNode | null;
    children: React.ReactNode;
    full?: boolean
}

export default function CardLayout({ children, footer, header,full }: Props) {

    const cls = `w-full card ${full ? "" : "max-w-md"}  bg-white shadow-xl rounded`

    return (
        <div className={cls}>
            { header && <div className="pt-5 card-header">{header}</div> }
            <div className="card-body">
                {children}
            </div>
            { footer && <div className="card-footer pb-4">{footer}</div> }
        </div>
    )
}
