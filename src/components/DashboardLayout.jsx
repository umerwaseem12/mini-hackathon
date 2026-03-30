import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function DashboardLayout() {
  return (
    <div style={styles.layout}>
      <Sidebar />
      <div style={styles.contentArea}>
        <Navbar />
        <main style={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

const styles = {
  layout: {
    display: "grid",
    gridTemplateColumns: "280px 1fr",
    minHeight: "100vh",
    background: "#f3f6fb",
  },
  contentArea: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
  },
  main: {
    flex: 1,
    padding: "24px",
  },
};
