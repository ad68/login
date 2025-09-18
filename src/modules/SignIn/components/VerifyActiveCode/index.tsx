import OtpInputs from "@/components/kit/OtpInputs";
import CountDown from './components/CountDown'
import useVerifyActiveCode from "../../hooks/useVerifyActiveCode";
import CustomButton from "@/components/kit/CustomButton";
export default function Index({ requestActiveCode, mobileNumber, goToRequestACtiveCode }: any) {
    const { activeCode, setActiveCode, login, resendBtnState, setResendBtnState, reloadTimer } = useVerifyActiveCode(requestActiveCode, mobileNumber)
    return <>
        <div className="flex justify-between">
            <h1>کد فعالسازی را وارد کنید</h1>
            <button onClick={goToRequestACtiveCode} className="text-blue-500">بازگشت</button>
        </div>


        <div className="mt-[50px]">

            <OtpInputs activeCode={activeCode} setActiveCode={setActiveCode} login={login} />
            {
                !resendBtnState && <CountDown totalCount={4} reload={true} resendBtnState={false} setResendBtnState={setResendBtnState} />
            }
            {resendBtnState && <section className="flex justify-center items-center relative pt-[5px]">
                <button onClick={reloadTimer} className="disabled:text-slate-300 text-[14px]  gap-[8px]  text-[#0076FD] flex items-center font-medium bg-transparent transition-all duration-400 mt-4" >
                    <div className="mt-[2px]">درخواست مجدد کد فعالسازی</div>
                </button>
                {/*  {loginLoading && <section className="resendCode_Loader"></section>} */}
            </section>}
            <CustomButton className="w-full mt-1">ورود</CustomButton>
        </div>
    </>
}
