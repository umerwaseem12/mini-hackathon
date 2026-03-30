import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addBranchReview, fetchBranches } from "../store/dataSlice";

export default function Reviews() {
  const dispatch = useDispatch();
  const { branches } = useSelector((state) => state.data);
  const user = useSelector((state) => state.auth.user);
  const [branchId, setBranchId] = useState("");
  const [review, setReview] = useState({ rating: 5, comment: "" });

  useEffect(() => {
    dispatch(fetchBranches());
  }, [dispatch]);

  useEffect(() => {
    if (user.role === "branchManager") {
      const branch = branches.find((branch) => branch.managerId === user.id || branch.managerId === user.uid);
      if (branch) {
        setBranchId(branch.id);
      }
    }
  }, [branches, user]);

  const selectedBranch = branches.find((branch) => branch.id === Number(branchId));

  const submitReview = async (event) => {
    event.preventDefault();
    if (!branchId || !review.comment) return;
    await dispatch(
      addBranchReview({
        branchId: Number(branchId),
        review: {
          id: Date.now(),
          userId: user.uid,
          rating: Number(review.rating),
          comment: review.comment,
        },
      })
    );
    setReview({ rating: 5, comment: "" });
  };

  const reviews = selectedBranch?.reviews || [];

  return (
    <div style={styles.page}>
      <section style={styles.panel}>
        <h2>Reviews</h2>
        <p>{user.role === "branchManager" ? "Review feedback for your branch." : "Share your thoughts about a branch."}</p>
        {user.role === "user" ? (
          <form onSubmit={submitReview} style={styles.form}>
            <label style={styles.label}>
              Branch
              <select value={branchId} onChange={(e) => setBranchId(e.target.value)} style={styles.input}>
                <option value="">Choose branch</option>
                {branches.map((branch) => (
                  <option key={branch.id} value={branch.id}>{branch.name}</option>
                ))}
              </select>
            </label>
            <label style={styles.label}>
              Rating
              <select value={review.rating} onChange={(e) => setReview({ ...review, rating: e.target.value })} style={styles.input}>
                {[5, 4, 3, 2, 1].map((rating) => (
                  <option key={rating} value={rating}>{rating} Stars</option>
                ))}
              </select>
            </label>
            <label style={styles.label}>
              Comment
              <textarea value={review.comment} onChange={(e) => setReview({ ...review, comment: e.target.value })} style={styles.textarea} />
            </label>
            <button type="submit" style={styles.button}>Submit Review</button>
          </form>
        ) : null}
      </section>

      <section style={styles.tablePanel}>
        <h3>{selectedBranch ? `Reviews for ${selectedBranch.name}` : "Branch Reviews"}</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>User ID</th>
              <th>Rating</th>
              <th>Comment</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((item) => (
              <tr key={item.id}>
                <td>{item.userId}</td>
                <td>{item.rating} ⭐</td>
                <td>{item.comment}</td>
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
  textarea: {
    minHeight: "120px",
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
};
