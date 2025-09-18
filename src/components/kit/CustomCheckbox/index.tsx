import { Checkbox } from "@/components/ui/checkbox";

type CustomCheckboxProps = {
    checked?: boolean;
    onChange: (checked: boolean) => void;
    label: string;
    className?: string;
};

const CustomCheckbox = ({ checked, onChange, label, className }: CustomCheckboxProps) => {
    return (
        <label className={`flex items-center gap-2 ${className}`} dir="rtl">
            <Checkbox
                checked={checked}
                onCheckedChange={onChange}
                className="w-5 h-5  checked:border-[#F1E7F5] rounded-sm bg-[#F1E7F5] checked:bg-primary  focus:outline-none"
            />
            <span className="text-black cursor-pointer">{label}</span>
        </label>
    );
};

export default CustomCheckbox;