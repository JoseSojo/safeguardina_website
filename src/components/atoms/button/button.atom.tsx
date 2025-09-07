import type { ButtonProps } from "../../../type/ui/ui.button";

interface Props extends ButtonProps {}

export default function Button({ children, color, size, variant, disabled, loading, fullWidth, className, onClick, type }: Props) {

    const customClass = `
        ${className ? className : ''} 
        btn
        ${color || 'btn-primary'} 
        ${variant || 'outline'} 
        ${fullWidth ? 'w-full' : ''} 
        ${size ? `btn-${size}` : ''}
    `;

    return (
        <button
            type={type || 'button'}
            className={customClass}
            onClick={onClick}
            disabled={disabled}
            data-loading={loading}
        >
            {children}
        </button>
    );
}