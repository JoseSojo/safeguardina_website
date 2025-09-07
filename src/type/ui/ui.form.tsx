import type { ChangeEvent } from "react";
import type { APLICATION_DEF_OBJECT } from "../app";

// Tipos de clases para colores de DaisyUI
export type DaisyUIColor =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'info'
  | 'success'
  | 'warning'
  | 'error'
  | string;


// Interfaz para Checkbox y Radio
export interface CheckboxRadioProps {
  id: string;
  name: string;
  checked: boolean;
  label?: string;
  color?: DaisyUIColor;
  className?: string;
  labelClassName?: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  readOnly?: boolean;
}

export const DINAMIC_REGEX = {
  name: {
    pattern: "^[A-Za-zÁÉÍÓÚáéíóúÑñ\\s]+$",
    message: "El nombre solo puede contener letras (mayúsculas y minúsculas), acentos, la letra 'ñ' y espacios."
  },
  age: {
    pattern: "^(1[0-9]{1}|[1-9]{1}[0-9]{1}|[1-9]{1}|[0-9]{1}[1-9]{1})$",
    message: "La edad debe ser un número entre 1 y 120."
  },
  username: {
    pattern: "^[a-zA-Z0-9_.-]{3,16}$",
    long: { "min": 3, "max": 16 },
    message: "El nombre de usuario debe tener entre 3 y 16 caracteres. Puede contener letras, números, guiones bajos (_), guiones (-) y puntos (.)."
  },
  email: {
    pattern: "^[\\w-.]+@([\\w-]+\\.)+[\\w-]{2,4}$",
    message: "Por favor, introduce un correo electrónico válido (ej. usuario@dominio.com)."
  },
  password: {
    pattern: "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,20}$",
    long: { "min": 8, "max": 20 },
    message: "La contraseña debe tener entre 8 y 20 caracteres y contener al menos una letra minúscula, una mayúscula, un número y un carácter especial (@$!%*?&)."
  },
  description: {
    pattern: "^.{1,255}$",
    long: { "min": 1, "max": 255 },
    message: "La descripción no puede exceder los 255 caracteres."
  },
  phone: {
    pattern: "^\\+[1-9]\\d{1,14}$",
    message: "El número de teléfono debe seguir el formato internacional, comenzando con el signo '+' (ej. +1234567890)."
  },
  codigo_postal: {
    pattern: "^\\d{5}$",
    message: "El código postal debe ser un número de 5 dígitos."
  }
}

export type DynamicFieldType =
  | 'text'
  | 'number'
  | 'date'
  | 'email'
  | 'password'

export type DynamicSelectFieldType =
  | 'option'
  | 'requets';

export interface DynamicFieldBase {
  name: string;
  required?: boolean;
  defaultValue?: string | number | boolean | null;
  placeholder?: string;
  cols?: number;
  message?: string;
  ico?: any;
  value: any;

  error?: boolean;
  className?: string;
  validation?: {  pattern: string, message: string, long?: { min: number, max: number } };
  color?: DaisyUIColor;
  labelClassName?: string;
  onChange?: (e: AllFieldFormType) => void;
  onBlur?: (e: AllFieldFormType) => void; 
}

export interface DynamicFormFieldOption {
  label?: string;
  value: string | number;
}

export interface DynamicFieldFile extends DynamicFieldBase {
  type: 'file'
  label: string;
  value: File;
}

export interface DynamicFormField extends DynamicFieldBase {
  label: string;
  labelClassName?: string;
  type: DynamicFieldType;
}

export interface DynamicFormSelectOption extends DynamicFieldBase {
  label: string;
  type: DynamicSelectFieldType;
  options?: { label: string, value: string }[];
  path?: APLICATION_DEF_OBJECT;
}

export interface DynamicTextareaField extends DynamicFieldBase {
  type: 'textarea'
  label: string;
  value: string;
}

export interface DynamicFieldCheckbox extends DynamicFieldBase {
  type: 'checkbox'
  label: string;
  value: boolean;
}

export interface DynamicFieldRadio extends DynamicFieldBase {
  type: 'radio'
  label: string;
  options: { label: string, value: string }[];
}

export type AllFieldFormType =
  | DynamicFormField
  | DynamicFormSelectOption
  | DynamicTextareaField
  | DynamicFieldFile
  | DynamicFieldCheckbox
  | DynamicFieldRadio;

export interface DynamicFormDefinition {
  formId: string;
  title?: string;
  fields: AllFieldFormType[];
}

