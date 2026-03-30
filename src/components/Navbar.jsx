import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../store/authSlice";
import { toggleCart } from "../store/cartSlice";
import CartDrawer from "./CartDrawer";

export default function Navbar() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  async function handleLogout() {
    await dispatch(logoutUser());
  }

  return (
    <>
      <nav style={styles.nav}>
        <div>
          <h2 style={styles.brand}>Franchise Management</h2>
          <div style={styles.userInfo}>
            {user?.name ? `${user.name} • ${user.role}` : "Welcome"}
          </div>
        </div>

        <div style={styles.actions}>
          <Link to="/dashboard" style={styles.linkButton}>
            Dashboard
          </Link>
          <Link to="/dashboard/products" style={styles.linkButton}>
            Products
          </Link>
          <button type="button" onClick={() => dispatch(toggleCart())} style={styles.cartButton}>
            🛒 {cartCount || 0} • Rs. {cartTotal.toFixed(2)}
          </button>
          <button onClick={handleLogout} style={styles.logoutButton}>
            Logout
          </button>
        </div>
      </nav>
      <CartDrawer />
    </>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 24px",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e2e8f0",
  },
  brand: {
    margin: 0,
    fontSize: "1.2rem",
    color: "#0f172a",
  },
  userInfo: {
    marginTop: "6px",
    fontSize: "0.95rem",
    color: "#475569",
  },
  actions: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },
  linkButton: {
    padding: "10px 16px",
    borderRadius: "12px",
    backgroundColor: "#38bdf8",
    color: "white",
    textDecoration: "none",
    fontWeight: 600,
  },
  logoutButton: {
    padding: "10px 16px",
    borderRadius: "12px",
    border: "none",
    backgroundColor: "#1d4ed8",
    color: "white",
    cursor: "pointer",
  },
};
