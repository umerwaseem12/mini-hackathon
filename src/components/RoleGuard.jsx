import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const normalizeRole = (role) => {
  if (!role) return role;
  if (role === "branch-manager") return "branchManager";
  return role;
};

export default function RoleGuard({ allowedRoles }) {
  const user = useSelector((state) => state.auth.user);
  const role = normalizeRole(user?.role);

  if (!user || !allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
