import { Inbox } from "lucide-react";

/**
 * Componente para mostrar un estado de "no hay resultados".
 * Ideal para cuando la búsqueda o la lista está vacía.
 * @param {string} message - El mensaje a mostrar. Por defecto: "No se encontraron resultados."
 */
export const NotResultComponent: React.FC<{ message?: string }> = ({ message = 'No se encontraron resultados.' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-slate-500 bg-white rounded-2xl border border-dashed border-slate-300 shadow-sm">
      <Inbox className="text-slate-400 mb-4" size={48} />
      <span className="text-xl font-medium">{message}</span>
      <p className="mt-2 text-center text-slate-400">Intenta ajustar tus filtros o añade un nuevo elemento.</p>
    </div>
  );
};