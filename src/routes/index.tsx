import { Route, Routes } from "react-router-dom";
import Login from '@/modules/SignIn'

export default function Index() {
    return <Routes>
        <Route path="/" element={<Login />} />

    </Routes>
}
