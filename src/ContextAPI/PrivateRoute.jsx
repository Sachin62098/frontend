import { Outlet, Navigate } from "react-router-dom"

function PrivateRoute() {
    const isLogIn = localStorage.getItem("token")
    return (
        isLogIn ? <Outlet /> : <Navigate to="/login" />
    )
}

export default PrivateRoute
