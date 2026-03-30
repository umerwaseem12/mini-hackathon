import { useDispatch, useSelector } from "react-redux";
import { changeQuantity, clearCart, removeFromCart, toggleCart } from "../store/cartSlice";

export default function CartDrawer() {
  const dispatch = useDispatch();
  const { items, isOpen } = useSelector((state) => state.cart);

  const cartTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isOpen) {
    return null;
  }

  return (
    <div style={styles.overlay} onClick={() => dispatch(toggleCart(false))}>
      <aside style={styles.drawer} onClick={(event) => event.stopPropagation()}>
        <div style={styles.header}>
          <div>
            <h3 style={styles.title}>Your Cart</h3>
            <p style={styles.subtitle}>{items.length} item{items.length !== 1 ? "s" : ""}</p>
          </div>
          <button type="button" onClick={() => dispatch(toggleCart(false))} style={styles.closeButton}>
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <p style={styles.emptyState}>Cart is empty. Add products from the catalog.</p>
        ) : (
          <>
            <div style={styles.items}>
              {items.map((item) => (
                <div key={item.id} style={styles.itemRow}>
                  <div>
                    <strong>{item.name}</strong>
                    <p style={styles.itemMeta}>Rs. {Number(item.price).toFixed(2)}</p>
                  </div>
                  <div style={styles.quantityRow}>
                    <button
                      type="button"
                      onClick={() => dispatch(changeQuantity({ productId: item.id, delta: -1 }))}
                      style={styles.qtyButton}
                    >
                      −
                    </button>
                    <span style={styles.qtyCount}>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => dispatch(changeQuantity({ productId: item.id, delta: 1 }))}
                      style={styles.qtyButton}
                    >
                      +
                    </button>
                  </div>
                  <div style={styles.itemActions}>
                    <span style={styles.itemTotal}>Rs. {(item.price * item.quantity).toFixed(2)}</span>
                    <button
                      type="button"
                      onClick={() => dispatch(removeFromCart(item.id))}
                      style={styles.removeButton}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div style={styles.footer}>
              <div>
                <div style={styles.totalLabel}>Subtotal</div>
                <div style={styles.totalAmount}>Rs. {cartTotal.toFixed(2)}</div>
              </div>
              <div style={styles.footerButtons}>
                <button
                  type="button"
                  onClick={() => dispatch(clearCart())}
                  style={styles.clearButton}
                >
                  Clear Cart
                </button>
                <button type="button" style={styles.checkoutButton}>
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(15, 23, 42, 0.35)",
    zIndex: 1000,
    display: "flex",
    justifyContent: "flex-end",
  },
  drawer: {
    width: "min(420px, 100%)",
    height: "100%",
    padding: "24px",
    background: "#ffffff",
    boxShadow: "-12px 0 42px rgba(15, 23, 42, 0.16)",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    margin: 0,
    fontSize: "1.3rem",
  },
  subtitle: {
    margin: "6px 0 0",
    color: "#64748b",
  },
  closeButton: {
    border: "none",
    background: "transparent",
    fontSize: "1.8rem",
    cursor: "pointer",
    color: "#334155",
  },
  emptyState: {
    marginTop: "40px",
    color: "#475569",
  },
  items: {
    display: "grid",
    gap: "16px",
    overflowY: "auto",
    paddingRight: "4px",
  },
  itemRow: {
    padding: "14px 16px",
    borderRadius: "20px",
    background: "#f8fafc",
    display: "grid",
    gap: "12px",
  },
  itemMeta: {
    margin: "6px 0 0",
    color: "#64748b",
  },
  quantityRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  qtyButton: {
    border: "none",
    borderRadius: "999px",
    width: "32px",
    height: "32px",
    background: "#e2e8f0",
    cursor: "pointer",
  },
  qtyCount: {
    minWidth: "24px",
    textAlign: "center",
    fontWeight: 700,
  },
  itemActions: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemTotal: {
    fontWeight: 700,
    color: "#0f172a",
  },
  removeButton: {
    border: "none",
    background: "#ef4444",
    color: "white",
    padding: "8px 12px",
    borderRadius: "12px",
    cursor: "pointer",
  },
  footer: {
    marginTop: "auto",
    display: "grid",
    gap: "14px",
  },
  totalLabel: {
    color: "#64748b",
    fontSize: "0.95rem",
  },
  totalAmount: {
    marginTop: "4px",
    fontSize: "1.4rem",
    fontWeight: 700,
  },
  footerButtons: {
    display: "flex",
    gap: "12px",
  },
  clearButton: {
    flex: 1,
    border: "1px solid #cbd5e1",
    borderRadius: "14px",
    background: "transparent",
    padding: "12px 16px",
    cursor: "pointer",
  },
  checkoutButton: {
    flex: 1,
    border: "none",
    borderRadius: "14px",
    background: "#2563eb",
    color: "white",
    padding: "12px 16px",
    cursor: "pointer",
  },
};
