import { Coins, UserPlus2, Wallet2 } from "lucide-react";
import { useDashboardMetrics } from "../../../infrastructure/hook/feature/dashboard/admin/useDashboardMetrics";
import type { UsersByRoleMetric } from "../../../type/feature/dashboard-admin.type";

export default function AdminDashboardPage() {

    // Componente para la Tarjeta de Métrica
    // const MetricCard = ({ title, value }: { title: string; value: string | number }) => (
    //     <div className="stats shadow bg-white">
    //         <div className="stat">
    //             <div className="stat-title">{title}</div>
    //             <div className="stat-value">{value}</div>
    //         </div>
    //     </div>
    // );

    // Componente para la Gráfica de Roles
    const RolesChart = ({ data }: { data: UsersByRoleMetric[] }) => {
        if (!data || data.length === 0) {
            return null;
        }

        const maxCount = Math.max(...data.map(item => item._count.id));

        const GetRoleName = (id: string) => {
            if (id === 'ADMINISTRATOR') return 'Administrador'
            else if (id === 'PROGRESSIVE_APP_USER_SINGLE') return 'Usuario Simple'
            else if (id === 'SECRETARY') return 'Secretario'
            return 'Desconocido'
        }

        return (
            <div className="card shadow-xl bg-white">
                <div className="card-body">
                    <h3 className="card-title text-xl">Usuarios por Rol</h3>
                    <div className="flex flex-col gap-2 p-4">
                        {data.map((item, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <span className="w-24 text-xs font-semibold">{GetRoleName(item.roleId)}</span>
                                <div className="flex-1 bg-gray-200 h-4 rounded-full overflow-hidden">
                                    <div
                                        className="bg-gradient-to-r from-primary/30 to-primary h-full transition-all duration-500"
                                        style={{ width: `${(item._count.id / maxCount) * 100}%` }}
                                    ></div>
                                </div>
                                <span className="font-bold">{item._count.id}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    };


    const {
        totalUsersQuery,
        activeUsersQuery,
        mrrQuery,
        usersByRoleQuery,
        paymentsByStatusQuery,
        totalFileSizeQuery,
    } = useDashboardMetrics();

    // Puedes verificar el estado de carga y error de forma individual o conjunta

    const isLoading =
        totalUsersQuery.isLoading ||
        activeUsersQuery.isLoading ||
        mrrQuery.isLoading ||
        usersByRoleQuery.isLoading ||
        paymentsByStatusQuery.isLoading ||
        totalFileSizeQuery.isLoading;

    const isError =
        totalUsersQuery.isError ||
        activeUsersQuery.isError ||
        mrrQuery.isError ||
        usersByRoleQuery.isError ||
        paymentsByStatusQuery.isError ||
        totalFileSizeQuery.isError;

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="alert alert-error">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span>Error: No se pudieron cargar las métricas.</span>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">Panel de Administración</h1>

            {/* Tarjetas de Métricas Principales */}
            <div className="stats stats-vertical lg:stats-horizontal shadow bg-white mb-8 w-full">
                <div className="stat">
                    <div className="stat-figure text-secondary">
                        <UserPlus2 />
                        {/* <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> */}
                    </div>
                    <div className="stat-title">Usuarios Registrados</div>
                    <div className="stat-value">{totalUsersQuery.data}</div>
                </div>
                <div className="stat">
                    <div className="stat-figure text-secondary">
                        <Coins />
                        {/* <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.484 9.49 5.253 8 5.253m4 0c1.832 0 3.178.508 4.044 1.253m-4.044 0a9 9 0 013.295 2.112m-3.295-2.112v-1m0 1a9 9 0 00-3.295 2.112m3.295-2.112h.01M8 12h-1m1 0a9 9 0 002.112 3.295m-2.112-3.295c.571 0 1.13.078 1.66.223m2.771-2.771v.001M16 12h-1m1 0a9 9 0 01-2.112 3.295m2.112-3.295c-.571 0-1.13-.078-1.66-.223m-2.771 2.771v.001M20 16.5a4.5 4.5 0 01-9 0v-1m9 1a4.5 4.5 0 00-9 0m9 0a4.5 4.5 0 01-9 0"></path></svg> */}
                    </div>
                    <div className="stat-title">Ingreso Recurrente (MRR)</div>
                    <div className="stat-value">${mrrQuery.data?.toFixed(2)}</div>
                </div>
                <div className="stat">
                    <div className="stat-figure text-secondary">
                        <Wallet2 />
                        {/* <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg> */}
                    </div>
                    <div className="stat-title">Suscripciones Activas</div>
                    <div className="stat-value">{activeUsersQuery.data}</div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <RolesChart data={usersByRoleQuery.data || []} />

                {/* Tarjeta de Pagos por Estado */}
                <div className="card shadow-xl bg-white">
                    <div className="card-body">
                        <h3 className="card-title text-xl">Pagos por Estado</h3>
                        <div className="overflow-x-auto">
                            <table className="table w-full">
                                <thead>
                                    <tr>
                                        <th>Estado</th>
                                        <th>Conteo</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paymentsByStatusQuery.data?.map((payment: any, index: number) => (
                                        <tr key={index}>
                                            <td><span className={`badge ${payment.status === 'COMPLETED' ? 'badge-success' : payment.status === 'FAILED' ? 'badge-error' : 'badge-warning'}`}>{payment.status}</span></td>
                                            <td>{payment._count.id}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* Métrica de Tamaño de Archivos */}
            <div className="card shadow-xl bg-white mb-8">
                <div className="card-body">
                    <h3 className="card-title text-xl">Tamaño Total de Archivos Subidos</h3>
                    <p>{totalFileSizeQuery && totalFileSizeQuery.data ? (totalFileSizeQuery.data / (1024 * 1024)).toFixed(2) : 'N/A'} MB</p>
                </div>
            </div>
        </div>
    );
}
