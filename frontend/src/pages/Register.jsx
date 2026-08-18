import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/Api";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await api.post(
        "/users/register",
        formData
      );

      alert(
        "Registration successful! Please log in."
      );

      navigate("/login");
    } catch (err) {
      console.error(
        "Registration error:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        <h1 style={styles.title}>
          Create Account
        </h1>

        <p style={styles.subtitle}>
          Create your account to start
          exploring properties.
        </p>

        {error && (
          <div style={styles.error}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* FIRST NAME */}

          <div style={styles.field}>
            <label style={styles.label}>
              First Name
            </label>

            <input
              type="text"
              name="firstName"
              placeholder="John"
              value={formData.firstName}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          {/* LAST NAME */}

          <div style={styles.field}>
            <label style={styles.label}>
              Last Name
            </label>

            <input
              type="text"
              name="lastName"
              placeholder="Doe"
              value={formData.lastName}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          {/* EMAIL */}

          <div style={styles.field}>
            <label style={styles.label}>
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="john@email.com"
              value={formData.email}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          {/* PASSWORD */}

          <div style={styles.field}>
            <label style={styles.label}>
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
              style={styles.input}
            />
          </div>

          {/* REGISTER */}

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading
              ? "Creating Account..."
              : "Register"}
          </button>

        </form>

        <p style={styles.loginText}>
          Already have an account?{" "}

          <Link
            to="/login"
            style={styles.link}
          >
            Login here
          </Link>
        </p>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "80vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
    background: "#f7f7f7",
  },

  card: {
    width: "100%",
    maxWidth: "450px",
    background: "#fff",
    padding: "35px",
    borderRadius: "16px",
    boxShadow:
      "0 5px 25px rgba(0,0,0,0.08)",
  },

  title: {
    margin: "0 0 8px",
    fontSize: "30px",
    color: "#222",
    textAlign: "center",
  },

  subtitle: {
    textAlign: "center",
    color: "#777",
    marginBottom: "28px",
  },

  error: {
    background: "#fff0f0",
    border: "1px solid #ffcccc",
    color: "#c62828",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "20px",
    fontSize: "14px",
  },

  field: {
    marginBottom: "18px",
  },

  label: {
    display: "block",
    marginBottom: "7px",
    fontWeight: "600",
    color: "#333",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontSize: "15px",
  },

  button: {
    width: "100%",
    padding: "13px",
    background: "#ff385c",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "700",
  },

  loginText: {
    textAlign: "center",
    marginTop: "25px",
    color: "#666",
  },

  link: {
    color: "#ff385c",
    fontWeight: "600",
    textDecoration: "none",
  },
};

export default Register;