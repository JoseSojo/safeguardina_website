// src/components/atoms/Input.tsx
import React from 'react';
import type { DynamicFieldCheckbox } from '../../../type/ui/ui.form';
import useField from '../../../infrastructure/hook/native/useField';

const InputCheck: React.FC<DynamicFieldCheckbox> = ({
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
        ${className ? className : ''} checkbox-bordered placeholder:text-gray-500 focus:outline-none checkbox
        ${field.getCheckboxColors(error ? 'error' : color || 'primary')} 
    `;

    return (
        <input
            name={name}
            type={'checkbox'}
            placeholder={placeholder}
            checked={value ? true : false}
            required={required}
            className={customClass}
        />
    );
};

export default InputCheck;