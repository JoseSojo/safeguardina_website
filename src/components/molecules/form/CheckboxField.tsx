import type { AllFieldFormType } from "../../../type/ui/ui.form";

interface Props {
    name: string;
    handleChange: (e: AllFieldFormType) => void;
    label: string;
}

export default function CheckboxField({ handleChange,label,name }: Props) {
    return <input type="checkbox" className="checkbox checkbox-primary checkbox-lg" name={name} onChange={(e) => handleChange({ label, name, type:'checkbox', value:e.target.checked })} />
}
