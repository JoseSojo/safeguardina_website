import React from 'react';
import { useTableLatestPayments, useTableMostUsedPaymentMethods, useTableRecentAndExpiring, useTableTopUsers } from '../../../../infrastructure/hook/feature/subscription/admin/useTablesSubscriptionDashboard';

// ====================================================================
// TIPOS DE DATOS
// ====================================================================

// Interfaces para las Tablas
export interface TableResponse<T> {
    tableTitle: string;
    data: T[];
}

// Interfaces específicas para cada tipo de tabla
export interface LatestPayment {
    id: string;
    amount: number;
    paidAt: string;
    reference: string;
    user: {
        name: string;
        email: string;
    };
    paymentMethodReference: {
        description: string;
        paymentMethodReference: {
            name: string;
        };
    };
}

export interface SubscriptionDetail {
    id: string;
    startDate: string;
    endDate: string;
    user: {
        name: string;
        email: string;
    };
    plan: {
        name: string;
    };
}

export interface SubscriptionPlan {
    id: string;
    name: string;
    description: string;
    price: number;
    durationDays: number;
}

export interface TopUser {
    name: string;
    email: string;
    balance?: number;
    _count?: {
        subscriptionPayment: number;
    };
}

export interface MostUsedPaymentMethod {
    paymentMethodId: string;
    _count: {
        paymentMethodId: number;
    };
}

// Define el estado asíncrono genérico para cualquier solicitud.
export interface AsyncState<T> {
    data: T | null;
    loading: boolean;
    error: Error | null;
}

/**
 * Componente genérico para renderizar una tabla HTML.
 * @template T Tipo de los datos de la fila.
 * @param data Array de objetos con los datos a mostrar.
 */
const TableComponent: React.FC<{ data: any[] }> = ({ data }) => {
    if (!data || data.length === 0) {
        return <p className="text-center text-gray-500">No hay datos para mostrar.</p>;
    }

    // Obtenemos las claves del primer objeto para usarlas como encabezados de la tabla.
    // Se manejan casos anidados para mostrar nombres de campos más amigables.
    const getHeaders = (item: any, prefix = ''): string[] => {
        return Object.keys(item).flatMap(key => {
            const value = item[key];
            if (value && typeof value === 'object' && !Array.isArray(value)) {
                // Si el valor es un objeto, obtenemos los encabezados de forma recursiva.
                const newPrefix = prefix ? `${prefix}.${key}` : key;
                return getHeaders(value, newPrefix);
            }
            // Para el caso de un objeto como TopUser._count
            if (key === '_count' && value && typeof value === 'object') {
                return Object.keys(value).map(countKey => `${key}.${countKey}`);
            }
            return [`${prefix ? prefix + '.' : ''}${key}`];
        });
    };

    const headers = getHeaders(data[0]);

    // Función para obtener el valor de una clave, manejando la navegación por objetos anidados.
    const getValue = (item: any, path: string): string => {
        return path.split('.').reduce((acc, currentKey) => {
            if (acc === null || typeof acc !== 'object' || acc[currentKey] === undefined) {
                return 'N/A';
            }
            const value = acc[currentKey];
            // Manejo especial para BigInt, común en COUNT()
            if (typeof value === 'bigint') {
                return value.toString();
            }
            return value;
        }, item);
    };

    console.log(headers);

    return (
        <div className="overflow-x-auto w-full">
            <table className="table"> 
                <thead className="bg-gray-50">
                    <tr>
                        {headers.map((header) => (<th>{header}</th> ))}
                    </tr>
                </thead>
                <tbody className="">
                    {data.map((item, rowIndex) => (
                        <tr key={rowIndex}>
                            {headers.map((header) => (
                                <td>
                                    {getValue(item, header)}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const LatestPaymentsTable: React.FC = () => {
    const { data, loading, error } = useTableLatestPayments();
    const tableData = data?.data || [];
    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 flex flex-col items-center">
            <h3 className="text-lg font-bold text-gray-800 text-center mb-4">Últimos Pagos</h3>
            {loading ? (
                <p className="text-gray-500 animate-pulse">Cargando pagos...</p>
            ) : error ? (
                <p className="text-red-500">Error al cargar la tabla de pagos.</p>
            ) : (
                <TableComponent data={tableData} />
            )}
        </div>
    );
};

const RecentAndExpiringTable: React.FC = () => {
    const { data, loading, error } = useTableRecentAndExpiring();
    const tableData = data?.data || [];
    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 flex flex-col items-center">
            <h3 className="text-lg font-bold text-gray-800 text-center mb-4">Suscripciones Recientes/Próximas</h3>
            {loading ? (
                <p className="text-gray-500 animate-pulse">Cargando suscripciones...</p>
            ) : error ? (
                <p className="text-red-500">Error al cargar la tabla de suscripciones.</p>
            ) : (
                <TableComponent data={tableData} />
            )}
        </div>
    );
};

const TopUsersTable: React.FC = () => {
    const { data, loading, error } = useTableTopUsers() as any;
    const tableData = data?.data.topWalletUsers || [];

    console.log(data?.tableTitle, data?.data.topWalletUsers);

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 flex flex-col items-center">
            <h3 className="text-lg font-bold text-gray-800 text-center mb-4">Usuarios Destacados</h3>
            {loading ? (
                <p className="text-gray-500 animate-pulse">Cargando usuarios...</p>
            ) : error ? (
                <p className="text-red-500">Error al cargar la tabla de usuarios.</p>
            ) : (
                <TableComponent data={tableData} />
            )}
        </div>
    );
};

const MostUsedPaymentMethodsTable: React.FC = () => {
    const { data, loading, error } = useTableMostUsedPaymentMethods();
    const tableData = data?.data || [];
    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 flex flex-col items-center">
            <h3 className="text-lg font-bold text-gray-800 text-center mb-4">Métodos de Pago Más Usados</h3>
            {loading ? (
                <p className="text-gray-500 animate-pulse">Cargando métodos de pago...</p>
            ) : error ? (
                <p className="text-red-500">Error al cargar la tabla de métodos de pago.</p>
            ) : (
                <TableComponent data={tableData} />
            )}
        </div>
    );
};

const TableDashboard: React.FC = () => {
    return (
        <div className="font-sans bg-gray-100 p-8 rounded-2xl">
            <h1 className="text-3xl font-extrabold text-gray-800 mb-6">Tablas de Suscripciones y Pagos</h1>
            <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6">
                <LatestPaymentsTable />
                <RecentAndExpiringTable />
                <TopUsersTable />
                <MostUsedPaymentMethodsTable />
            </div>
        </div>
    );
};

export default TableDashboard;
