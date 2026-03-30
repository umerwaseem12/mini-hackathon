import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBranches, updateBranchEmployee, addBranchEmployee, deleteBranchEmployee } from "../store/dataSlice";

export default function Employees() {
  const dispatch = useDispatch();
  const { branches } = useSelector((state) => state.data);
  const user = useSelector((state) => state.auth.user);
  const [form, setForm] = useState({ name: "", email: "", contact: "" });
  const [editEmployee, setEditEmployee] = useState(null);
  const [selectedBranchId, setSelectedBranchId] = useState(null);

  useEffect(() => {
    dispatch(fetchBranches());
  }, [dispatch]);

  useEffect(() => {
    if (user.role === "branchManager") {
      const branch = branches.find((branch) => branch.managerId === user.id || branch.managerId === user.uid);
      if (branch) {
        setSelectedBranchId(branch.id);
      }
    }
  }, [branches, user]);

  const currentBranch = branches.find((branch) => branch.id === Number(selectedBranchId));
  const employees = currentBranch?.employees || branches.flatMap((branch) => branch.employees || []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!currentBranch) return;
    const employee = { id: editEmployee?.id || Date.now(), ...form };
    if (editEmployee) {
      await dispatch(updateBranchEmployee({ branchId: currentBranch.id, employee }));
    } else {
      await dispatch(addBranchEmployee({ branchId: currentBranch.id, employee }));
    }
    setForm({ name: "", email: "", contact: "" });
    setEditEmployee(null);
  };

  return (
    <div style={styles.page}>
      <section style={styles.panel}>
        <h2>Employees</h2>
        <p>{user.role === "branchManager" ? "Manage your branch employees." : "View employee assignments across branches."}</p>
        {user.role === "branchManager" && currentBranch ? (
          <form onSubmit={handleSubmit} style={styles.form}>
            <label style={styles.label}>
              Name
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={styles.input} />
            </label>
            <label style={styles.label}>
              Email
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={styles.input} />
            </label>
            <label style={styles.label}>
              Contact
              <input value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} style={styles.input} />
            </label>
            <button type="submit" style={styles.button}>{editEmployee ? "Update Employee" : "Add Employee"}</button>
          </form>
        ) : null}
      </section>

      <section style={styles.tablePanel}>
        <h3>Employee Directory</h3>
        <label style={styles.label}>
          Choose branch
          <select value={selectedBranchId || ""} onChange={(e) => setSelectedBranchId(e.target.value)} style={styles.input}>
            <option value="">All branches</option>
            {branches.map((branch) => (
              <option key={branch.id} value={branch.id}>{branch.name}</option>
            ))}
          </select>
        </label>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Branch</th>
              {user.role === "branchManager" && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {branches.flatMap((branch) =>
              (branch.employees || []).map((employee) => (
                <tr key={`${branch.id}-${employee.id}`}>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.contact}</td>
                  <td>{branch.name}</td>
                  {user.role === "branchManager" && branch.id === currentBranch?.id ? (
                    <td>
                      <button onClick={() => { setEditEmployee(employee); setForm({ name: employee.name, email: employee.email, contact: employee.contact }); }} style={styles.smallButton}>Edit</button>
                      <button onClick={() => dispatch(deleteBranchEmployee({ branchId: currentBranch.id, employeeId: employee.id }))} style={styles.deleteButton}>Delete</button>
                    </td>
                  ) : <td>{user.role === "branchManager" ? "" : ""}</td>}
                </tr>
              ))
            )}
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
