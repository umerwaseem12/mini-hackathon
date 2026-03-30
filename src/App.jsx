// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Login, { LOGIN_ROUTE } from "./Pages/Login";
import Signup from "./Pages/Signup";
import Dashboard from "./Pages/Dashboard";
import Branches from "./Pages/Branches";
import Products from "./Pages/Products";
import Offers from "./Pages/Offers";
import Inventory from "./Pages/Inventory";
import Employees from "./Pages/Employees";
import Orders from "./Pages/Orders";
import Reviews from "./Pages/Reviews";
import Contact from "./Pages/Contact";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleGuard from "./components/RoleGuard";
import DashboardLayout from "./components/DashboardLayout";

function DashboardRoute() {
  const user = useSelector((state) => state.auth.user);
  if (user?.role === "user") {
    return <Navigate to="/dashboard/products" replace />;
  }
  return <Dashboard />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root to named login route */}
        <Route path="/" element={<Navigate to={LOGIN_ROUTE} replace />} />
        <Route path={LOGIN_ROUTE} element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardRoute />} />

            <Route element={<RoleGuard allowedRoles={["admin"]} />}>
              <Route path="branches" element={<Branches />} />
              <Route path="offers" element={<Offers />} />
            </Route>

            <Route element={<RoleGuard allowedRoles={["admin", "branchManager"]} />}>
              <Route path="inventory" element={<Inventory />} />
              <Route path="employees" element={<Employees />} />
            </Route>

            <Route element={<RoleGuard allowedRoles={["admin", "branchManager", "user"]} />}>
              <Route path="products" element={<Products />} />
            </Route>

            <Route element={<RoleGuard allowedRoles={["admin", "branchManager"]} />}>
              <Route path="reviews" element={<Reviews />} />
            </Route>

            <Route element={<RoleGuard allowedRoles={["admin", "branchManager"]} />}>
              <Route path="orders" element={<Orders />} />
            </Route>
          </Route>
        </Route>

        <Route path="/contact" element={<Contact />} />

        {/* Optional: Catch-all route for 404 */}
        <Route path="*" element={<h1 style={{ textAlign: "center", marginTop: 50 }}>Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}