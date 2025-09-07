// src/components/atoms/Input.tsx
import React from 'react';
import type { DynamicFieldCheckbox } from '../../../type/ui/ui.form';
import useField from '../../../infrastructure/hook/native/useField';

const InputRadio: React.FC<DynamicFieldCheckbox> = ({
    name,
    placeholder,
    value,
    error,
    required,
    color,
    className,
}) => {
    const field = useField();

    const customClass = `
        ${className ? className : ''} radio-bordered w-full placeholder:text-gray-500 focus:outline-none radio
        ${field.getColorsText(error ? 'error' : 'text-black')} 
        ${field.getColorsBorder(error ? 'error' : color || 'primary')} 
    `;

    return (
        <input
            name={name}
            type={'radio'}
            placeholder={placeholder}
            checked={value ? true : false}
            required={required}
            className={customClass}
        />
    );
};

export default InputRadio;