import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBranches, updateBranchInventory } from "../store/dataSlice";

export default function Inventory() {
  const dispatch = useDispatch();
  const { branches } = useSelector((state) => state.data);
  const user = useSelector((state) => state.auth.user);
  const [inventory, setInventory] = useState({ chicken: 0, beef: 0, mutton: 0, bread: 0, fries: 0 });
  const [selectedBranchId, setSelectedBranchId] = useState(null);

  const fallbackBranches = [
    {
      id: 1,
      name: "Karachi",
      location: "Karachi",
      inventory: { chicken: 120, beef: 95, mutton: 80, bread: 180, fries: 150 },
    },
    {
      id: 2,
      name: "Lahore",
      location: "Lahore",
      inventory: { chicken: 110, beef: 100, mutton: 85, bread: 200, fries: 140 },
    },
    {
      id: 3,
      name: "Islamabad",
      location: "Islamabad",
      inventory: { chicken: 100, beef: 90, mutton: 75, bread: 220, fries: 130 },
    },
  ];

  const [localBranches, setLocalBranches] = useState(fallbackBranches);
  const branchList = branches.length > 0 ? branches : localBranches;
  const isUsingLocalBranches = branches.length === 0;

  useEffect(() => {
    dispatch(fetchBranches());
  }, [dispatch]);

  useEffect(() => {
    if (user.role === "branchManager") {
      const branch = branchList.find((branch) => branch.managerId === user.id || branch.managerId === user.uid);
      if (branch) {
        setSelectedBranchId(branch.id);
        setInventory(branch.inventory || inventory);
      }
    }
  }, [branchList, user]);

  const filteredBranchOptions = branchList.filter((branch) => branch.managerId === user.id || branch.managerId === user.uid);
  const branchOptions =
    user.role === "admin"
      ? branchList
      : filteredBranchOptions.length > 0
      ? filteredBranchOptions
      : branchList;

  const handleUpdate = async (event) => {
    event.preventDefault();
    if (!selectedBranchId) return;

    if (isUsingLocalBranches) {
      setLocalBranches((current) =>
        current.map((branch) =>
          branch.id === Number(selectedBranchId) ? { ...branch, inventory } : branch
        )
      );
    } else {
      await dispatch(updateBranchInventory({ branchId: Number(selectedBranchId), inventory }));
    }
  };

  return (
    <div style={styles.page}>
      <section style={styles.panel}>
        <h2>Inventory</h2>
        <p>{user.role === "admin" ? "View all branch stock levels." : "Update the inventory for your assigned branch."}</p>
        <label style={styles.label}>
          Branch
          <select
            value={selectedBranchId || ""}
            onChange={(e) => {
              const branchId = Number(e.target.value);
              setSelectedBranchId(branchId);
              const branch = branchList.find((item) => item.id === branchId);
              setInventory(branch?.inventory || inventory);
            }}
            style={styles.input}
          >
            <option value="">Select branch</option>
            {branchOptions.map((branch) => (
              <option key={branch.id} value={branch.id}>{branch.name}</option>
            ))}
          </select>
        </label>

        {selectedBranchId && user.role !== "admin" ? (
          <form style={styles.form} onSubmit={handleUpdate}>
            {Object.entries(inventory).map(([key, value]) => (
              <label key={key} style={styles.label}>
                {key.charAt(0).toUpperCase() + key.slice(1)}
                <input
                  type="number"
                  value={value}
                  onChange={(e) => setInventory({ ...inventory, [key]: Number(e.target.value) })}
                  style={styles.input}
                />
              </label>
            ))}
            <button type="submit" style={styles.button}>Save Inventory</button>
          </form>
        ) : null}
      </section>

      <section style={styles.tablePanel}>
        <h3>Branch Inventory Summary</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Branch</th>
            </tr>
          </thead>
          <tbody>
            {branchList.map((branch) => (
              <tr key={branch.id}>
                <td>{branch.name}</td>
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
  label: {
    display: "grid",
    gap: "8px",
    marginTop: "16px",
    color: "#334155",
    fontWeight: 600,
  },
  input: {
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid #cbd5e1",
    background: "#f8fafc",
  },
  form: {
    display: "grid",
    gap: "14px",
    marginTop: "18px",
  },
  button: {
    marginTop: "14px",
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
};
