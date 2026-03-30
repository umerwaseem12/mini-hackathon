import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { LOGIN_ROUTE } from "../Pages/Login";

export default function ProtectedRoute() {
  const user = useSelector((state) => state.auth.user);
  if (!user) {
    return <Navigate to={LOGIN_ROUTE} replace />;
  }
  return <Outlet />;
}
