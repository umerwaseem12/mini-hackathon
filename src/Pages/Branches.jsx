import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createBranch, deleteBranch, fetchBranches, updateBranch } from "../store/dataSlice";

export default function Branches() {
  const dispatch = useDispatch();
  const { branches } = useSelector((state) => state.data);
  const [form, setForm] = useState({ name: "", location: "", managerId: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    dispatch(fetchBranches());
  }, [dispatch]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name || !form.location || !form.managerId) return;
    if (editId) {
      await dispatch(updateBranch({ branchId: editId, payload: form }));
    } else {
      await dispatch(createBranch({ ...form, inventory: { chicken: 150, beef: 100, mutton: 80, bread: 200, fries: 250 }, employees: [], reviews: [] }));
    }
    setForm({ name: "", location: "", managerId: "" });
    setEditId(null);
  };

  const handleEdit = (branch) => {
    setEditId(branch.id);
    setForm({ name: branch.name, location: branch.location, managerId: branch.managerId || "" });
  };

  return (
    <div style={styles.page}>
      <section style={styles.panel}>
        <h2>Branch Management</h2>
        <p>Create new branches, assign a manager, and inspect branch metadata.</p>
        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>
            Branch Name
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={styles.input}
            />
          </label>
          <label style={styles.label}>
            Location
            <input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              style={styles.input}
            />
          </label>
          <label style={styles.label}>
            Manager ID
            <input
              value={form.managerId}
              onChange={(e) => setForm({ ...form, managerId: e.target.value })}
              style={styles.input}
              placeholder="Paste manager uid"
            />
          </label>
          <div style={styles.formActions}>
            <button type="submit" style={styles.button}>{editId ? "Update Branch" : "Add Branch"}</button>
            {editId && <button type="button" style={styles.dangerButton} onClick={() => { setEditId(null); setForm({ name: "", location: "", managerId: "" }); }}>Cancel</button>}
          </div>
        </form>
      </section>

      <section style={styles.tablePanel}>
        <h3>Branch List</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Location</th>
              <th>Manager ID</th>
              <th>Inventory Items</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {branches.map((branch) => (
              <tr key={branch.id}>
                <td>{branch.name}</td>
                <td>{branch.location}</td>
                <td>{branch.managerId || "Unassigned"}</td>
                <td>{Object.keys(branch.inventory || {}).length}</td>
                <td>
                  <button onClick={() => handleEdit(branch)} style={styles.smallButton}>Edit</button>
                  <button onClick={() => dispatch(deleteBranch(branch.id))} style={styles.deleteButton}>Delete</button>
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
    color: "#334155",
    fontWeight: 600,
  },
  input: {
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid #cbd5e1",
    background: "#f8fafc",
    color: "#0f172a",
    outline: "none",
  },
  formActions: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },
  button: {
    padding: "12px 18px",
    borderRadius: "14px",
    border: "none",
    background: "#0ea5e9",
    color: "white",
    cursor: "pointer",
  },
  dangerButton: {
    padding: "12px 18px",
    borderRadius: "14px",
    border: "none",
    background: "#ef4444",
    color: "white",
    cursor: "pointer",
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
