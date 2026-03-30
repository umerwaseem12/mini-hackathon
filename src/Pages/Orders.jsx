import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createOrder, fetchBranches, fetchOrders, fetchProducts } from "../store/dataSlice";

export default function Orders() {
  const dispatch = useDispatch();
  const { branches, orders, products } = useSelector((state) => state.data);
  const user = useSelector((state) => state.auth.user);
  const [form, setForm] = useState({ branchId: "", product: "", quantity: 1 });

  useEffect(() => {
    dispatch(fetchBranches());
    dispatch(fetchProducts());
    dispatch(fetchOrders());
  }, [dispatch]);

  const submitOrder = async (event) => {
    event.preventDefault();
    if (!form.branchId || !form.product || !form.quantity) return;
    await dispatch(createOrder({
      userId: user.uid,
      branchId: Number(form.branchId),
      product: form.product,
      quantity: Number(form.quantity),
      status: "Placed",
    }));
    setForm({ branchId: "", product: "", quantity: 1 });
  };

  const visibleOrders = user.role === "admin" ? orders : orders.filter((order) => order.userId === user.uid);

  return (
    <div style={styles.page}>
      {(user.role === "user" || user.role === "admin") && (
        <section style={styles.panel}>
          <h2>{user.role === "admin" ? "All Orders" : "Place New Order"}</h2>
          {user.role === "user" ? (
            <form onSubmit={submitOrder} style={styles.form}>
              <label style={styles.label}>
                Branch
                <select value={form.branchId} onChange={(e) => setForm({ ...form, branchId: e.target.value })} style={styles.input}>
                  <option value="">Choose branch</option>
                  {branches.map((branch) => (
                    <option key={branch.id} value={branch.id}>{branch.name}</option>
                  ))}
                </select>
              </label>
              <label style={styles.label}>
                Product
                <select value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} style={styles.input}>
                  <option value="">Choose product</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.name}>{product.name}</option>
                  ))}
                </select>
              </label>
              <label style={styles.label}>
                Quantity
                <input
                  type="number"
                  min="1"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
                  style={styles.input}
                />
              </label>
              <button type="submit" style={styles.button}>Place Order</button>
            </form>
          ) : (
            <p style={styles.helpText}>This view lists all orders in the system for administrators.</p>
          )}
        </section>
      )}

      <section style={styles.tablePanel}>
        <h3>{user.role === "admin" ? "Orders Overview" : "My Orders"}</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Product</th>
              <th>Branch</th>
              <th>Quantity</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {visibleOrders.map((order) => {
              const branch = branches.find((item) => item.id === order.branchId);
              return (
                <tr key={order.id}>
                  <td>{order.product}</td>
                  <td>{branch?.name || order.branchId}</td>
                  <td>{order.quantity}</td>
                  <td>{order.status}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}

const styles = {
  page: {
    display: "grid",
    gap: "24px",
  },
  panel: {
    padding: "24px",
    background: "white",
    borderRadius: "24px",
    boxShadow: "0 24px 60px rgba(15, 23, 42, 0.06)",
  },
  form: {
    display: "grid",
    gap: "14px",
    marginTop: "18px",
  },
  label: {
    display: "grid",
    gap: "8px",
    fontWeight: 600,
    color: "#334155",
  },
  input: {
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid #cbd5e1",
    background: "#f8fafc",
  },
  button: {
    padding: "12px 18px",
    borderRadius: "14px",
    border: "none",
    background: "#0ea5e9",
    color: "white",
    cursor: "pointer",
    width: "max-content",
  },
  helpText: {
    color: "#64748b",
  },
  tablePanel: {
    padding: "24px",
    background: "white",
    borderRadius: "24px",
    boxShadow: "0 24px 60px rgba(15, 23, 42, 0.06)",
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
};
