import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchBranches, fetchProducts, fetchOffers, fetchOrders } from "../store/dataSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { branches, products, offers, orders } = useSelector((state) => state.data);
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    dispatch(fetchBranches());
    dispatch(fetchProducts());
    dispatch(fetchOffers());
    dispatch(fetchOrders());
  }, [dispatch]);

  const summaryCards = [
    { label: "Branches", value: branches.length, color: "#38bdf8" },
    { label: "Products", value: products.length, color: "#0ea5e9" },
    { label: "Orders", value: orders.length, color: "#22c55e" },
    { label: "Offers", value: offers.length, color: "#f59e0b" },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <div>
          <h1 style={styles.heading}>Welcome back, {user?.name || user?.email}</h1>
          <p style={styles.subheading}>
            Your role is <strong>{user?.role}</strong>. Use the menu to manage system data and workflows.
          </p>
        </div>
        <div style={styles.linkGrid}>
          <Link to="/dashboard/products" style={styles.quickLink}>
            Browse Products
          </Link>
          <Link to="/dashboard/orders" style={styles.quickLink}>
            Orders
          </Link>
          <Link to="/dashboard/inventory" style={styles.quickLink}>
            Inventory
          </Link>
        </div>
      </div>

      <div style={styles.cards}>
        {summaryCards.map((card) => (
          <div key={card.label} style={{ ...styles.statCard, borderColor: card.color }}>
            <span style={styles.statLabel}>{card.label}</span>
            <strong style={styles.statValue}>{card.value}</strong>
          </div>
        ))}
      </div>

      {user?.role === "admin" && (
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Admin Controls</h2>
          <p style={styles.sectionText}>Use the sidebar to manage branches, products, offers, reviews, and orders.</p>
        </section>
      )}

      {user?.role === "branchManager" && (
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Branch Management</h2>
          <p style={styles.sectionText}>Manage your branch inventory, employees, and customer reviews.</p>
        </section>
      )}

      {user?.role === "user" && (
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Customer Portal</h2>
          <p style={styles.sectionText}>Browse products, place orders, and submit branch reviews.</p>
        </section>
      )}
    </div>
  );
}

const styles = {
  page: {
    display: "grid",
    gap: "24px",
  },
  hero: {
    display: "grid",
    gap: "18px",
    padding: "28px",
    background: "white",
    borderRadius: "24px",
    boxShadow: "0 24px 60px rgba(15, 23, 42, 0.08)",
  },
  heading: {
    margin: 0,
    fontSize: "2rem",
    color: "#0f172a",
  },
  subheading: {
    color: "#475569",
    lineHeight: 1.7,
    maxWidth: "720px",
  },
  linkGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
  },
  quickLink: {
    padding: "16px 20px",
    borderRadius: "16px",
    background: "#eff6ff",
    color: "#0f172a",
    textDecoration: "none",
    minWidth: "160px",
    textAlign: "center",
    fontWeight: 600,
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "18px",
  },
  statCard: {
    padding: "22px",
    borderRadius: "22px",
    border: "2px solid",
    background: "white",
  },
  statLabel: {
    color: "#475569",
    fontSize: "0.95rem",
  },
  statValue: {
    display: "block",
    marginTop: "18px",
    fontSize: "2.2rem",
    color: "#0f172a",
  },
  section: {
    padding: "24px",
    background: "white",
    borderRadius: "22px",
    boxShadow: "0 24px 60px rgba(15, 23, 42, 0.06)",
  },
  sectionTitle: {
    margin: 0,
    fontSize: "1.35rem",
    color: "#0f172a",
  },
  sectionText: {
    color: "#64748b",
    marginTop: "10px",
    lineHeight: 1.7,
  },
};
