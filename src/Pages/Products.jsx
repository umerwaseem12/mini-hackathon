import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createProduct, deleteProduct, fetchProducts, updateProduct } from "../store/dataSlice";
import { addToCart, toggleCart } from "../store/cartSlice";

export default function Products() {
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.data);
  const user = useSelector((state) => state.auth.user);
  const [form, setForm] = useState({ name: "", price: "" });
  const [editId, setEditId] = useState(null);
  const [sizeSelection, setSizeSelection] = useState({});

  const fallbackProducts = [
    { id: 1, name: "Zinger Burger", price: 450 },
    { id: 2, name: "Fries", price: 150 },
    { id: 3, name: "Biryani", price: 780 },
    { id: 4, name: "Broast", price: 620 },
    { id: 5, name: "Coke", price: 120 },
    { id: 6, name: "Juice", price: 180 },
    { id: 7, name: "Mayo Roll", price: 260 },
    { id: 8, name: "Tikka", price: 690 },
    { id: 9, name: "Karahi", price: 860 },
    { id: 10, name: "Cheese Handi", price: 940 },
    { id: 11, name: "Pulao", price: 520 },
    { id: 12, name: "Nihari", price: 820 },
    { id: 13, name: "Korma", price: 710 },
    { id: 14, name: "Pizza", price: 950 },
  ];
  const [localProducts, setLocalProducts] = useState(fallbackProducts);
  const displayedProducts = products?.length > 0 ? products : localProducts;

  useEffect(() => {
    dispatch(fetchProducts()).then((action) => {
      if (action.type === "data/fetchProducts/fulfilled" && action.payload?.length > 0) {
        setLocalProducts(action.payload);
      }
    });
  }, [dispatch]);

  const submitProduct = async (event) => {
    event.preventDefault();
    if (!form.name || !form.price) return;
    const payload = { name: form.name, price: Number(form.price) };
    if (editId) {
      if (products?.length > 0) {
        await dispatch(updateProduct({ productId: editId, payload }));
      } else {
        setLocalProducts((current) =>
          current.map((product) =>
            product.id === editId ? { ...product, ...payload } : product
          )
        );
      }
    } else {
      if (products?.length > 0) {
        await dispatch(createProduct(payload));
      } else {
        setLocalProducts((current) => [
          ...current,
          { id: Date.now(), ...payload },
        ]);
      }
    }
    setForm({ name: "", price: "" });
    setEditId(null);
  };

  const handleDeleteProduct = async (productId) => {
    if (products?.length > 0) {
      await dispatch(deleteProduct(productId));
    } else {
      setLocalProducts((current) => current.filter((product) => product.id !== productId));
    }
  };

  const getPizzaSizePrice = (basePrice, size) => {
    const multipliers = { Small: 0.88, Medium: 1, Large: 1.04 };
    const calculated = Math.round(basePrice * (multipliers[size] || 1));
    return Math.min(calculated, 1000);
  };

  const handleAddToCart = (product) => {
    const size = product.name.toLowerCase().includes("pizza")
      ? sizeSelection[product.id] || "Medium"
      : undefined;

    const price = product.name.toLowerCase().includes("pizza")
      ? getPizzaSizePrice(product.price, size)
      : product.price;

    dispatch(addToCart({ ...product, size, price }));
    dispatch(toggleCart(true));
  };

  return (
    <div style={styles.page}>
      <section style={styles.panel}>
        <div style={styles.headerRow}>
          <div>
            <h2>Products</h2>
            <p>{user.role === "admin" ? "Manage products for every branch." : "Browse product catalog and pricing."}</p>
          </div>
        </div>

        {user.role === "admin" ? (
          <form onSubmit={submitProduct} style={styles.form}>
            <label style={styles.label}>
              Product Name
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                style={styles.input}
              />
            </label>
            <label style={styles.label}>
              Price
              <input
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                type="number"
                style={styles.input}
              />
            </label>
            <button type="submit" style={styles.button}>{editId ? "Update Product" : "Add Product"}</button>
          </form>
        ) : null}
      </section>

      <section style={styles.tablePanel}>
        <h3>Product Catalog</h3>
        {displayedProducts.length === 0 ? (
          <p style={styles.emptyCart}>No products available yet. If you are admin, please add a product.</p>
        ) : (
          <div style={styles.productGrid}>
            {displayedProducts.map((product) => (
              <article key={product.id} style={styles.card}>
                <div style={styles.cardHeader}>
                  <h4 style={styles.cardTitle}>{product.name}</h4>
                  <span style={styles.cardPrice}>
                    Rs. {Number(product.name.toLowerCase().includes("pizza") ? getPizzaSizePrice(product.price, sizeSelection[product.id] || "Medium") : product.price).toFixed(2)}
                  </span>
                </div>
                <p style={styles.cardText}>
                  Fresh menu item ready to add to your order.
                  {product.name.toLowerCase().includes("pizza") && ""}
                </p>
                {product.name.toLowerCase().includes("pizza") && (
                  <label style={styles.sizeLabel}>
                    Size
                    <select
                      value={sizeSelection[product.id] || "Medium"}
                      onChange={(e) =>
                        setSizeSelection((current) => ({
                          ...current,
                          [product.id]: e.target.value,
                        }))
                      }
                      style={styles.sizeSelect}
                    >
                      <option value="Small">Small</option>
                      <option value="Medium">Medium</option>
                      <option value="Large">Large</option>
                    </select>
                  </label>
                )}
                <div style={styles.cardActions}>
                  <button
                    onClick={() => handleAddToCart(product)}
                    style={styles.button}
                  >
                    Add to Cart
                  </button>
                  <div style={styles.actionGroup}>
                    {user.role === "admin" && (
                      <>
                        <button
                          onClick={() => {
                            setEditId(product.id);
                            setForm({ name: product.name, price: String(product.price) });
                          }}
                          style={styles.smallButton}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          style={styles.deleteButton}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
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
  tablePanel: {
    padding: "24px",
    background: "white",
    borderRadius: "24px",
    boxShadow: "0 24px 60px rgba(15, 23, 42, 0.06)",
    overflowX: "auto",
  },
  productGrid: {
    display: "grid",
    gap: "20px",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  },
  card: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    padding: "20px",
    borderRadius: "22px",
    background: "#f8fafc",
    boxShadow: "0 18px 40px rgba(15, 23, 42, 0.06)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
  },
  cardTitle: {
    margin: 0,
    fontSize: "1.1rem",
    color: "#0f172a",
  },
  cardPrice: {
    fontWeight: 700,
    color: "#0ea5e9",
  },
  cardText: {
    margin: 0,
    color: "#475569",
    lineHeight: 1.5,
  },
  cardActions: {
    display: "grid",
    gap: "12px",
  },
  sizeLabel: {
    display: "grid",
    gap: "8px",
    marginTop: "12px",
    fontWeight: 600,
    color: "#334155",
  },
  sizeSelect: {
    padding: "12px 14px",
    borderRadius: "14px",
    border: "1px solid #cbd5e1",
    background: "#ffffff",
    color: "#0f172a",
  },
  actionGroup: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  smallButton: {
    padding: "8px 12px",
    marginRight: "8px",
    borderRadius: "12px",
    border: "none",
    background: "#38bdf8",
    color: "white",
    cursor: "pointer",
  },
  actionCell: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px",
  },
  cartSummary: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  cartButton: {
    padding: "10px 16px",
    borderRadius: "14px",
    border: "none",
    background: "#0ea5e9",
    color: "white",
    cursor: "pointer",
  },
  cartTotal: {
    fontWeight: 700,
    color: "#0f172a",
  },
  cartHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  closeButton: {
    padding: "8px 14px",
    borderRadius: "12px",
    border: "none",
    background: "#94a3b8",
    color: "white",
    cursor: "pointer",
  },
  qtyControls: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
  },
  emptyCart: {
    color: "#64748b",
  },
  deleteButton: {
    padding: "8px 12px",
    borderRadius: "12px",
    border: "none",
    background: "#ef4444",
    color: "white",
    cursor: "pointer",
  },
};
