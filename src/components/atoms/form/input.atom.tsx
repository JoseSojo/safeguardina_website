// src/components/atoms/Input.tsx
import React from 'react';
import type { DynamicFormField } from '../../../type/ui/ui.form';
import useField from '../../../infrastructure/hook/native/useField';

const Input: React.FC<DynamicFormField> = ({
    name,
    value,
    onChange,
    onBlur,
    placeholder,
    error,
    type,
    required,
    color,
    className,
    label,
}) => {
    const field = useField();

    const customClass = `
        input-bordered w-full placeholder:text-gray-500 focus:outline-none input
        ${field.getColorsText(error ? 'error' : 'text-black')} 
        ${field.getColorsBorder(error ? 'error' : color || 'primary')} 
    `;

    return (
        <input
            name={name}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={(e) => {onChange && onChange({name,value:e.target.value,onChange,type,label:label})}}
            onBlur={() => onBlur && onBlur({name,value,onChange,type,label:label})}
            required={required}
            className={className ? className : customClass}
        />
    );
};

export default Input;