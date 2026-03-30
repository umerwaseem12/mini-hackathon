import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Sidebar() {
  const user = useSelector((state) => state.auth.user);
  const role = user?.role;

  const links = [
    ...(role === "admin"
      ? [
          { to: "/dashboard/branches", label: "Branches" },
          { to: "/dashboard/products", label: "Products" },
          { to: "/dashboard/offers", label: "Offers" },
          { to: "/dashboard/inventory", label: "Inventory" },
          { to: "/dashboard/employees", label: "Employees" },
          { to: "/dashboard/orders", label: "Orders" },
        ]
      : []),
    ...(role === "branchManager"
      ? [
          { to: "/dashboard/products", label: "Products" },
          { to: "/dashboard/inventory", label: "Inventory" },
          { to: "/dashboard/employees", label: "Employees" },
          { to: "/dashboard/reviews", label: "Reviews" },
        ]
      : []),
    ...(role === "user"
      ? [
          { to: "/dashboard/products", label: "Products" },
        ]
      : []),
  ];

  return (
    <aside style={styles.sidebar}>
      <div>
        <div style={styles.brand}>Franchise System</div>
        <div style={styles.userBox}>
          <div style={styles.userLabel}>Signed in as</div>
          <div style={styles.userValue}>{user?.name || user?.email}</div>
          <div style={styles.roleValue}>{role}</div>
        </div>
      </div>

      <nav style={styles.nav}>
        {links.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            style={({ isActive }) => ({
              ...styles.link,
              background: isActive ? "rgba(56, 189, 248, 0.18)" : "transparent",
            })}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

const styles = {
  sidebar: {
    background: "#ffffff",
    color: "#0f172a",
    padding: "28px 20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    borderRight: "1px solid #e2e8f0",
  },
  brand: {
    fontSize: "1.3rem",
    fontWeight: 700,
    marginBottom: "24px",
    color: "#0f172a",
  },
  userBox: {
    marginBottom: "32px",
    padding: "18px",
    borderRadius: "16px",
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
  },
  userLabel: {
    fontSize: "0.75rem",
    color: "#94a3b8",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
  },
  userValue: {
    marginTop: "8px",
    fontSize: "1rem",
    fontWeight: 700,
  },
  roleValue: {
    marginTop: "4px",
    fontSize: "0.85rem",
    color: "#60a5fa",
  },
  nav: {
    display: "grid",
    gap: "10px",
  },
  link: {
    display: "block",
    padding: "12px 16px",
    borderRadius: "12px",
    textDecoration: "none",
    color: "#0f172a",
    fontWeight: 500,
    transition: "background 0.25s",
  },
};
