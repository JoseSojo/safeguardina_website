import { Loader2 } from "lucide-react";

/**
 * Componente para mostrar un estado de carga.
 * Utiliza un spinner animado para indicar que los datos se están cargando.
 */
export const LoaderComponent: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-slate-500 bg-slate-50 rounded-2xl border border-slate-200 shadow-inner">
      <Loader2 className="animate-spin text-indigo-500 mb-4" size={48} />
      <span className="text-xl font-medium">Cargando datos...</span>
      <p className="mt-2 text-center text-slate-400">Por favor, espera un momento.</p>
    </div>
  );
};