// src/components/atoms/Input.tsx
import React from 'react';
import type { DynamicTextareaField } from '../../../type/ui/ui.form';
import useField from '../../../infrastructure/hook/native/useField';

const Textarea: React.FC<DynamicTextareaField> = ({
    name,
    value,
    placeholder,
    error,
    required,
    color,
    className,
}) => {
    const field = useField();

    const customClass = `
        ${className ? className : ''} max-h-96 textarea-bordered w-full placeholder:text-gray-500 focus:outline-none textarea
        ${field.getColorsText(error ? 'error' : 'text-black')} 
        ${field.getColorsBorder(error ? 'error' : color || 'primary')} 
    `;

    return (
        <textarea
            name={name}
            placeholder={placeholder}
            required={required}
            className={customClass}
        >{value}</textarea>
    );
};

export default Textarea;