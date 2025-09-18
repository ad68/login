import { useAxios } from "@/hooks";
import { useState } from "react";
const useVerifyActiveCode = (requestActiveCode: any, mobileNumber: string) => {
    const [resendBtnState, setResendBtnState] = useState(false);
    const [reloadTimerState, setReloadTimerState] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);
    const [activeCode, setActiveCode] = useState("")
    const login = () => {
        let params = { mobileNumber: mobileNumber, code: activeCode }
        useAxios.post("https://api.bakapp.ir/bakapp/api/sso/v1/login-or-signup", params).then(res => {
        }).catch()
    }
    const reloadTimer = () => {
        setResendBtnState(false);
        setReloadTimerState(!reloadTimer);
        requestActiveCode()
    };
    return {
        resendBtnState,
        setResendBtnState,
        setReloadTimerState,
        actionLoading,
        setActionLoading,
        activeCode,
        setActiveCode,
        login,
        reloadTimerState,
        reloadTimer
    }
}
export default useVerifyActiveCode