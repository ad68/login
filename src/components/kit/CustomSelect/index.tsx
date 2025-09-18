import React, { forwardRef, memo } from "react";
import {
    Select,
    SelectTrigger,
    SelectContent,
    SelectItem,
    SelectValue,
} from "@/components/ui/select";

type CustomSelectProps = {
    options: { value: string; label: string }[];
    value?: string;
    onChange: (value: string) => void;
    className?: string;
    boxSize?: "normal" | "large";
};

const CustomSelect = forwardRef<HTMLButtonElement, CustomSelectProps>(
    ({ options, boxSize, onChange, value, className }, ref) => {
        return (
            <Select value={value} onValueChange={onChange}>
                <SelectTrigger
                    ref={ref}
                    dir="rtl"
                    className={`w-full ${boxSize === "large" ? "h-12" : "h-9"} bg-white focus:border-blue-400 text-black rounded-[6px] border border-[#EBEBEB] ${className}`}
                >
                    <SelectValue placeholder="انتخاب کنید" />
                </SelectTrigger>
                <SelectContent dir="rtl" className="cursor-pointer text-right animate-in ">
                    {options.map((option) => (
                        <SelectItem
                            key={option.value}
                            value={option.value}
                            className="cursor-pointer text-right bg-white animate-in"
                        >
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        );
    }
);

CustomSelect.displayName = "CustomSelect";

export default memo(CustomSelect);
