import { CheckCircle, Clock, Receipt, XCircle } from "lucide-react";
import CardLayout from "../../layout/card.layout";

export const payments = [
    {
        id: '1',
        date: '15/12/2024',
        amount: 29.99,
        description: 'Suscripción Pro Premium',
        status: 'completed',
        method: 'Visa •••• 4567'
    },
    {
        id: '2',
        date: '15/11/2024',
        amount: 29.99,
        description: 'Suscripción Pro Premium',
        status: 'completed',
        method: 'Visa •••• 4567'
    },
    {
        id: '3',
        date: '15/10/2024',
        amount: 29.99,
        description: 'Suscripción Pro Premium',
        status: 'completed',
        method: 'PayPal'
    },
    {
        id: '4',
        date: '10/10/2024',
        amount: 100.00,
        description: 'Recarga de créditos',
        status: 'completed',
        method: 'Transferencia'
    },
    {
        id: '5',
        date: '15/09/2024',
        amount: 29.99,
        description: 'Suscripción Pro Premium',
        status: 'pending',
        method: 'Visa •••• 4567'
    }
];


export default function ListPaymentProfile() {

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'completed':
                return <CheckCircle className="w-5 h-5 text-success" />;
            case 'pending':
                return <Clock className="w-5 h-5 text-warning" />;
            default:
                return <XCircle className="w-5 h-5 text-error" />;
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'completed':
                return <div className="badge badge-success">Completado</div>;
            case 'pending':
                return <div className="badge badge-warning">Pendiente</div>;
            default:
                return <div className="badge badge-error">Fallido</div>;
        }
    };

    return (
        <CardLayout full>
            <h2 className="card-title text-2xl mb-4 flex items-center gap-2">
                <Receipt className="w-6 h-6 text-primary" />
                Historial de Pagos
            </h2>

            <div className="overflow-x-auto">
                <table className="table table-zebra">
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Descripción</th>
                            <th>Método</th>
                            <th>Monto</th>
                            <th>Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.map((payment) => (
                            <tr key={payment.id} className="hover">
                                <td>{payment.date}</td>
                                <td>
                                    <div className="flex items-center gap-2">
                                        {getStatusIcon(payment.status)}
                                        <span>{payment.description}</span>
                                    </div>
                                </td>
                                <td>{payment.method}</td>
                                <td className="font-semibold">${payment.amount}</td>
                                <td>{getStatusBadge(payment.status)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="card-actions justify-end mt-4">
                <button className="btn btn-outline">Ver Todo el Historial</button>
            </div>
        </CardLayout>
    )
}

