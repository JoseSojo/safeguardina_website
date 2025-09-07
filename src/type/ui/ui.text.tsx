// Tipos de colores basados en la paleta de DaisyUI
export type DaisyUIColor =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'neutral'
  | 'info'
  | 'success'
  | 'warning'
  | 'error'
  | string; // Permite cualquier otra clase de color si es necesario

// Tipos de tamaño de texto de Tailwind
export type DaisyUIFontSize =
  | 'text-xs'
  | 'text-sm'
  | 'text-base'
  | 'text-lg'
  | 'text-xl'
  | 'text-2xl'
  // Puedes añadir todos los tamaños que necesites
  | string;

// Tipos para pesos de fuente de DaisyUI
export type DaisyUIFontWeight =
  | 'font-thin'
  | 'font-light'
  | 'font-normal'
  | 'font-medium'
  | 'font-semibold'
  | 'font-bold'
  | string;

// Interfaz para componentes de texto
export interface TextProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'strong' | 'b' | 'i';
  color?: DaisyUIColor;
  size?: DaisyUIFontSize;
  weight?: DaisyUIFontWeight;
  className?: string;
}