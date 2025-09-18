import { UploadCloudIcon } from "lucide-react";
import { useRef, useEffect } from "react";

type CustomInputFileProps = {
    value?: File | null;
    onChange?: (file: File | null) => void;
    className?: string;
};

export default function CustomInputFile({
    value,
    onChange,
    className,
}: CustomInputFileProps) {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const handleClick = () => {
        inputRef.current?.click();
    };
    const fileHandleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        onChange?.(file ?? null);
    };
    /*  useEffect(() => {
         console.log("Image", value);
     }, [value]); */

    return (
        <section
            className={`overflow-hidden h-[36px] relative flex bg-slate-50 cursor-pointer items-center rounded-1xl border-[1px] rounded-[8px] border-silver ${className}`}
        >
            <input
                onChange={fileHandleChange}
                ref={inputRef}
                type="file"
                className="hidden"
            /* accept="image/*" */
            />
            <button
                onClick={handleClick}
                type="button"
                className="h-full flex justify-center rounded-e-lg items-center gap-2 w-[120px] bg-secondary text-center text-white text-sm"
            >
                <UploadCloudIcon />
                انتخاب فایل
            </button>
            <input
                type="text"
                readOnly
                value={value ? value.name : ""}
                placeholder="هیچ فایلی انتخاب نشده"
                className="flex-1 px-2 text-sm outline-none bg-transparent"
            />
        </section>
    );
}
