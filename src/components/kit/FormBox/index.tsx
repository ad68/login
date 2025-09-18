import { ReactNode } from "react"
import ComponentLoader from "../ComponentLoader"
import { ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils"
type FormBoxProp = {
    title?: string,
    children?: ReactNode,
    loadable?: boolean
    loading?: boolean
}
export default function FormBox({ title, loading, children }: FormBoxProp) {
    return <section className={cn(title && "mt-10", title ? "rounded-se-lg rounded-b-lg border-slate-200" : "rounded-lg border-secondary-200", "border  shadow-lg  min-h-[50px] relative p-3")}>
        <div className="w-full"></div>
        {title && <div className="px-3 flex items-center min-w-[180px] absolute top-[-32px] py-1 right-[-1px] bg-gradient-to-r from-primary to-[#55e29f] rounded-se-3xl rounded-ss-sm text-white pr-2">
            <ChevronLeft className="w-[22px]" />
            {title}</div>}
        {loading && <div className="w-[99%] z-50 h-[96%] top-[2%] left-[0.5%] absolute bg-white flex justify-center items-center">
            <ComponentLoader />
        </div>}
        {children}
    </section>
}
