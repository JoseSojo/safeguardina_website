import type { DaisyUIColor } from "../../../type/ui/ui.text"

export default function useField() {
    
    const getColorsText = (color: DaisyUIColor) => {
        switch (color) {
            case 'primary':
                return 'text-primary'
            case 'secondary':
                return 'text-secondary'
            case 'accent':
                return 'text-accent'
            case 'neutral':
                return 'text-neutral'
            case 'info':
                return 'text-info'
            case 'success':
                return 'text-success'
            case 'warning':
                return 'text-warning'
            case 'error':
                return 'text-error'
            default:
                return 'text-base-content'
        }
    }

    const getColorsBorder = (color: DaisyUIColor) => {
        switch (color) {
            case 'primary':
                return 'border-primary'
            case 'secondary':
                return 'border-secondary'
            case 'accent':
                return 'border-accent'
            case 'neutral':
                return 'border-neutral'
            case 'info':
                return 'border-info'
            case 'success':
                return 'border-success'
            case 'warning':
                return 'border-warning'
            case 'error':
                return 'border-error'
            default:
                return color
        }
    }

    const getColorsBg = (color: DaisyUIColor) => {
        switch (color) {
            case 'primary':
                return 'bg-primary-content'
            case 'secondary':
                return 'bg-secondary-content'
            case 'accent':
                return 'bg-accent-content'
            case 'neutral':
                return 'bg-neutral-content'
            case 'info':
                return 'bg-info-content'
            case 'success':
                return 'bg-success-content'
            case 'warning':
                return 'bg-warning-content'
            case 'error':
                return 'bg-error-content'
            default:
                return color
        }
    }

    const getCheckboxColors = (color: DaisyUIColor) => {
        switch (color) {
            case 'primary':
                return 'checkbox-primary'
            case 'secondary':
                return 'checkbox-secondary'
            case 'accent':
                return 'checkbox-accent'
            case 'neutral':
                return 'checkbox-neutral'
            case 'info':
                return 'checkbox-info'
            case 'success':
                return 'checkbox-success'
            case 'warning':
                return 'checkbox-warning'
            case 'error':
                return 'checkbox-error'
            default:
                return color
        }
    }

    return {
        getCheckboxColors,
        getColorsText,
        getColorsBorder,
        getColorsBg
    }
}
