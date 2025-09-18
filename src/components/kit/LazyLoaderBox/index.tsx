import { ReactNode, useState } from "react"
import ComponentLoader from "../ComponentLoader"
import { ChevronLeft, ChevronUpIcon, MoreHorizontal } from "lucide-react"
import CustomButton from "../CustomButton"


type LazyLoaderBoxProp = {
    title: string,
    children?: ReactNode,
    loadable?: boolean
    loading?: boolean
}
export default function LazyLoaderBox({ title, loading, children }: LazyLoaderBoxProp) {
    const [showChildren, setShowChildren] = useState(false)
    return <section className="border rounded-2xl overflow-hidden border-slate-200 shadow-lg rounded-b-lg relative">
        <div className="flex justify-between bg-white border border-primary-50 p-3 w-full">
            <div className="px-3 flex items-center  text-primary pr-2">
                <ChevronLeft className="w-[22px]" />
                {title}
            </div>
            <CustomButton icon={showChildren ?
                <ChevronUpIcon className="w-[25px]" /> :
                <MoreHorizontal className="w-[25px]" />}
                onClick={() => setShowChildren(!showChildren)}
                round color="secondary" size="small" variant="outlined" className="w-[165px]">
                {showChildren ? "بستن" : "نمایش اطلاعات"}
            </CustomButton>
        </div>

        {showChildren && <div className="py-4 px-10">{children}</div>}


    </section>
}
