
import { LucideCloudUpload } from "lucide-react";
import { useRef, useState } from "react";

export default function CustomInputImage() {
    const inputRef = useRef<any>(null)
    const [preview, setPreview] = useState<string | undefined>(undefined);

    const handleClick = () => {
        inputRef.current.click()
    }
    const fileHandleChange = (e: any) => {
        const file = e.target.files[0]
        setPreview(URL.createObjectURL(file))
    }
    return <section onClick={handleClick} className="w-[200px] h-[200px] relative flex justify-center cursor-pointer items-center rounded-3xl border-[2px] border-silver border-dashed">
        <input onChange={fileHandleChange} ref={inputRef} type="file" className="hidden" />
        <LucideCloudUpload className="w-[60px] h-[60px] text-primary" />
        {preview && <img src={preview} alt="" className="w-[90%] h-[90%] absolute rounded-xl" />}

    </section>
}
