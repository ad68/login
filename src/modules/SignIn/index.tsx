import VerifyActiveCode from './components/VerifyActiveCode'
import RequestActiveCode from './components/RequestActiveCode'
import useLogin from './hooks/useLogin'
/* import useLogin from "../hooks/useLogin" */
export default function Index() {
    const { loginMode, requestActiveCode, mobileNumber, setMobileNumber, goToRequestACtiveCode, actionLoading } = useLogin()
    return (<div className="fixed top-0 left-0 w-full h-full flex justify-center items-center">
        <div className="w-[500px] max-w-full  rounded-[38px] flex shadow-xl bg-white overflow-hidden  mt-[40px] mb-[100px]">
            <div className="h-full bg-white w-full flex justify-center items-center rounded-l-[40px] ml-[-35px]">
                <div className="w-[395px] h-[580px]">
                    <h1 className="text-[20px] font-bold mt-[25px]">ورود به پنل کاربری</h1>
                    {loginMode === "requestActiveCode" && <RequestActiveCode actionLoading={actionLoading} requestActiveCode={requestActiveCode} mobileNumber={mobileNumber} setMobileNumber={setMobileNumber} />}
                    {loginMode === "login" && <VerifyActiveCode goToRequestACtiveCode={goToRequestACtiveCode} mobileNumber={mobileNumber} requestActiveCode={requestActiveCode} />}
                </div>
            </div>
        </div>
    </div>)
}



