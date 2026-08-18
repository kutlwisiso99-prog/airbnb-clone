import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/Api";
import { useAuth } from "../context/AuthContext";

function BecomeHost() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleBecomeHost() {
    try {
      setLoading(true);
      setError("");
      const response = await api.post("/users/become-host");
      updateUser(response.data.user || { role: "host" });
      navigate("/host", { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to become a host.");
    } finally {
      setLoading(false);
    }
  }

  if (!user) return <div style={styles.center}><h2>Please log in first.</h2></div>;
  if (["host", "admin"].includes(user.role)) return <div style={styles.center}><h2>You are already a host.</h2><button onClick={() => navigate("/host")} style={styles.primaryButton}>Go to Host Dashboard</button></div>;

  return <div style={styles.page}><div style={styles.card}>
    <div style={styles.icon}>🏡</div><h1>Become a Host</h1>
    <p style={styles.subtitle}>Share your property with guests and start hosting.</p>
    {error && <div style={styles.error}>{error}</div>}
    <button onClick={handleBecomeHost} disabled={loading} style={styles.primaryButton}>{loading ? "Setting up your host account..." : "Become a Host"}</button>
    <button onClick={() => navigate("/dashboard")} style={styles.secondaryButton}>Maybe Later</button>
  </div></div>;
}

const styles = { page: { minHeight: "80vh", display: "flex", justifyContent: "center", alignItems: "center", padding: "40px 20px", background: "#f7f7f7" }, card: { width: "100%", maxWidth: "650px", background: "#fff", borderRadius: "20px", padding: "45px", boxShadow: "0 8px 30px rgba(0,0,0,0.08)", textAlign: "center" }, icon: { fontSize: "55px", marginBottom: "10px" }, subtitle: { color: "#666", lineHeight: "1.6", margin: "0 auto 30px" }, primaryButton: { width: "100%", padding: "14px", background: "#ff385c", color: "#fff", border: "none", borderRadius: "8px", fontSize: "16px", fontWeight: "600" }, secondaryButton: { width: "100%", padding: "14px", marginTop: "10px", background: "#fff", color: "#333", border: "1px solid #ddd", borderRadius: "8px", fontSize: "16px" }, error: { color: "#d32f2f", background: "#ffebee", padding: "12px", borderRadius: "8px", marginBottom: "15px" }, center: { minHeight: "70vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "15px" } };

export default BecomeHost;
