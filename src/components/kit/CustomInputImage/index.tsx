import { Edit2Icon } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import UploadIcon from '@/assets/images/upload.png'
import CustomButton from "../CustomButton";
type CustomInputImageProps = {
    value?: File | null;
    onChange?: (file: File | null) => void;
    className?: string;
};

export default function CustomInputImage({
    value,
    onChange,
    className,
}: CustomInputImageProps) {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [preview, setPreview] = useState<string | undefined>(undefined);

    const handleClick = () => {
        inputRef.current?.click();
    };

    const fileHandleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            onChange?.(file);
        }
    };

    useEffect(() => {
        if (value instanceof File) {
            const objectUrl = URL.createObjectURL(value);
            setPreview(objectUrl);
            return () => URL.revokeObjectURL(objectUrl);
        } else {
            setPreview(undefined);
        }
        console.log("Image", value)
    }, [value]);

    return (
        <section
            className={`w-[200px] h-[200px] relative flex justify-center cursor-pointer items-center rounded-3xl border-[2px] border-silver border-dashed ${className}`}
        >
            <input
                onChange={fileHandleChange}
                ref={inputRef}
                type="file"
                className="hidden"
                accept="image/*"
            />
            {!preview &&
                <div className="w-full flex flex-col justify-center gap-4 items-center">
                    <img src={UploadIcon} className="w-[80px]" alt="" />

                    <CustomButton type="button" onClick={handleClick} round size="small" variant="outlined" className="m-auto" color="secondary" >انتخاب فایل</CustomButton>
                </div>
            }
            {preview && (
                <>
                    <img
                        src={preview}
                        alt="preview"
                        className="w-[90%] h-[90%] absolute rounded-xl object-cover"
                    />
                    <button type="button" onClick={handleClick} className="rounded-full bg-blue-600 hover:bg-blue-700 transition-all text-white w-[30px] h-[30px] absolute top-4 left-4 flex justify-center items-center">
                        <Edit2Icon className="w-[15px]" />
                    </button>
                </>

            )}

        </section>
    );
}
