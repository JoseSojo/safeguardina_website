import React, { useState } from 'react';
import {
    useKpiActiveSubscriptions,
    useKpiActiveUsers,
    useKpiExpiringSoon,
    useKpiNewSubscriptions,
    useKpiRevenue,
} from '../../../../infrastructure/hook/feature/subscription/admin/useKpisSubscriptionDashboard'; // Asegúrate de que la ruta sea correcta.

/**
 * Componente para mostrar un solo KPI.
 * @param title El título del KPI.
 * @param value El valor del KPI.
 * @param unit La unidad del valor (ej. '€', '%').
 * @param description La descripción del KPI.
 * @param loading Indica si el dato está cargando.
 * @param error El objeto de error si la llamada falló.
 */
const KpiCard: React.FC<{
  title: string;
  value: number | string | null;
  unit: string;
  description: string;
  loading: boolean;
  error: Error | null;
}> = ({ title, value, unit, description, loading, error }) => {
  if (loading) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
        <h3 className="text-sm font-semibold text-gray-500">{title}</h3>
        <p className="mt-2 text-3xl font-bold text-gray-900 animate-pulse">Cargando...</p>
        <p className="mt-1 text-xs text-gray-400">{description}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-lg border border-red-200">
        <h3 className="text-sm font-semibold text-red-600">{title}</h3>
        <p className="mt-2 text-xl font-bold text-red-600">Error</p>
        <p className="mt-1 text-xs text-red-400">No se pudo cargar la data.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
      <h3 className="text-sm font-semibold text-gray-500">{title}</h3>
      <p className="mt-2 text-3xl font-bold text-gray-900">{value !== null ? `${value}${unit}` : 'N/A'}</p>
      <p className="mt-1 text-xs text-gray-400">{description}</p>
    </div>
  );
};

/**
 * Componente principal del Dashboard para los KPIs.
 * Agrupa y muestra todas las tarjetas de KPIs.
 */
const KpiDashboard: React.FC = () => {
  const [newSubscriptionsPeriod, setNewSubscriptionsPeriod] = useState<'week' | 'month'>('month');
  const [expiringSoonDays, setExpiringSoonDays] = useState(30);

  const revenue = useKpiRevenue();
  const activeSubscriptions = useKpiActiveSubscriptions();
  const newSubscriptions = useKpiNewSubscriptions(newSubscriptionsPeriod);
  const activeUsers = useKpiActiveUsers();
  const expiringSoon = useKpiExpiringSoon(expiringSoonDays);

  return (
    <div className="font-sans bg-gray-100 p-8 rounded-2xl">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-6">Dashboard de Suscripciones</h1>
      
      {/* Inputs para modificar los períodos */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex-1">
          <label htmlFor="new-subs-period" className="block text-sm font-medium text-gray-700">Período de Nuevas Suscripciones:</label>
          <select
            id="new-subs-period"
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
            value={newSubscriptionsPeriod}
            onChange={(e) => setNewSubscriptionsPeriod(e.target.value as 'week' | 'month')}
          >
            <option value="day">Día</option>
            <option value="week">Semana</option>
            <option value="month">Mes</option>
            <option value="year">Año</option>
          </select>
        </div>

        <div className="flex-1">
          <label htmlFor="expiring-days" className="block text-sm font-medium text-gray-700">Días para el Vencimiento:</label>
          <input
            type="number"
            id="expiring-days"
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
            value={expiringSoonDays}
            onChange={(e) => setExpiringSoonDays(Number(e.target.value))}
            min="1"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        <KpiCard
          title={revenue.data?.title || 'Ingresos Totales'}
          value={revenue.data?.value ?? null}
          unit={revenue.data?.unit || ''}
          description={revenue.data?.description || ''}
          loading={revenue.loading}
          error={revenue.error}
        />
        <KpiCard
          title={activeSubscriptions.data?.title || 'Suscripciones Activas'}
          value={activeSubscriptions.data?.value ?? null}
          unit={activeSubscriptions.data?.unit || ''}
          description={activeSubscriptions.data?.description || ''}
          loading={activeSubscriptions.loading}
          error={activeSubscriptions.error}
        />
        <KpiCard
          title={newSubscriptions.data?.title || 'Nuevas Suscripciones'}
          value={newSubscriptions.data?.value ?? null}
          unit={newSubscriptions.data?.unit || ''}
          description={newSubscriptions.data?.description || ''}
          loading={newSubscriptions.loading}
          error={newSubscriptions.error}
        />
        <KpiCard
          title={activeUsers.data?.title || 'Usuarios Activos'}
          value={activeUsers.data?.value ?? null}
          unit={activeUsers.data?.unit || ''}
          description={activeUsers.data?.description || ''}
          loading={activeUsers.loading}
          error={activeUsers.error}
        />
        <KpiCard
          title={expiringSoon.data?.title || 'Vencen Pronto'}
          value={expiringSoon.data?.value ?? null}
          unit={expiringSoon.data?.unit || ''}
          description={expiringSoon.data?.description || ''}
          loading={expiringSoon.loading}
          error={expiringSoon.error}
        />
      </div>
    </div>
  );
};

export default KpiDashboard;
