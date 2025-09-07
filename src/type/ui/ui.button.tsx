import React from 'react';

// Tipos de colores de DaisyUI para botones
export type DaisyUIButtonColor =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'info'
  | 'success'
  | 'warning'
  | 'error'
  | 'ghost'
  | 'link'
  | string;

// Tipos de tamaños de DaisyUI para botones
export type DaisyUIButtonSize = 'lg' | 'md' | 'sm' | 'xs' | string;

// Interfaz para el componente Button
export interface ButtonProps {
  children?: React.ReactNode;
  color?: DaisyUIButtonColor;
  size?: DaisyUIButtonSize;
  variant?: 'outline' | 'ghost' | 'link' | 'neutral';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
}
