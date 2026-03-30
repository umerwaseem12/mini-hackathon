import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createOffer, deleteOffer, fetchOffers, updateOffer } from "../store/dataSlice";

export default function Offers() {
  const dispatch = useDispatch();
  const { offers } = useSelector((state) => state.data);
  const [offer, setOffer] = useState({ title: "", discount: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    dispatch(fetchOffers());
  }, [dispatch]);

  const submitOffer = async (event) => {
    event.preventDefault();
    if (!offer.title || !offer.discount) return;
    const payload = { name: offer.title, discount: Number(offer.discount) };
    if (editId) {
      await dispatch(updateOffer({ offerId: editId, payload }));
    } else {
      await dispatch(createOffer(payload));
    }
    setOffer({ title: "", discount: "" });
    setEditId(null);
  };

  return (
    <div style={styles.page}>
      <section style={styles.panel}>
        <h2>Offer Management</h2>
        <p>Create or modify discounts that apply to user orders across the system.</p>
        <form onSubmit={submitOffer} style={styles.form}>
          <label style={styles.label}>
            Offer Title
            <input
              value={offer.title}
              onChange={(e) => setOffer({ ...offer, title: e.target.value })}
              style={styles.input}
            />
          </label>
          <label style={styles.label}>
            Discount Percentage
            <input
              value={offer.discount}
              onChange={(e) => setOffer({ ...offer, discount: e.target.value })}
              style={styles.input}
              placeholder="e.g. 15"
              type="number"
            />
          </label>
          <button style={styles.button} type="submit">{editId ? "Update Offer" : "Add Offer"}</button>
        </form>
      </section>

      <section style={styles.tablePanel}>
        <h3>Active Offers</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Discount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {offers.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.discount}%</td>
                <td>
                  <button onClick={() => { setEditId(item.id); setOffer({ title: item.name, discount: item.discount }); }} style={styles.smallButton}>Edit</button>
                  <button onClick={() => dispatch(deleteOffer(item.id))} style={styles.deleteButton}>Delete</button>
                </td>
              </tr>
            ))}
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
  smallButton: {
    padding: "8px 12px",
    marginRight: "8px",
    borderRadius: "12px",
    border: "none",
    background: "#38bdf8",
    color: "white",
    cursor: "pointer",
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
