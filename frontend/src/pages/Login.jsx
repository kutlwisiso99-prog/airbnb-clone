import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

async function handleSubmit(e) {
  e.preventDefault();
  setError("");

  try {
    const loggedInUser = await login(
      email,
      password
    );

    console.log(
      "Logged in user:",
      loggedInUser
    );

    if (
      loggedInUser?.role === "host" ||
      loggedInUser?.role === "admin"
    ) {
      navigate("/host");
    } else {
      navigate("/dashboard");
    }

  } catch (err) {
    console.error(err);

    setError(
      err.response?.data?.message ||
        "Invalid email or password"
    );
  }
}

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        <h1 style={styles.title}>
          Login
        </h1>

        <p style={styles.subtitle}>
          Welcome back! Log in to your account.
        </p>

        {error && (
          <div style={styles.error}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* EMAIL */}

          <div style={styles.field}>
            <label style={styles.label}>
              Email Address
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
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
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
              style={styles.input}
            />
          </div>

          {/* LOGIN */}

          <button
            type="submit"
            style={styles.button}
          >
            Login
          </button>

        </form>

        <p style={styles.registerText}>
          Don't have an account?{" "}

          <Link
            to="/register"
            style={styles.link}
          >
            Register here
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
    maxWidth: "420px",
    background: "#fff",
    padding: "35px",
    borderRadius: "16px",
    boxShadow:
      "0 5px 25px rgba(0,0,0,0.08)",
  },

  title: {
    textAlign: "center",
    margin: "0 0 8px",
    fontSize: "30px",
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
  },

  field: {
    marginBottom: "18px",
  },

  label: {
    display: "block",
    marginBottom: "7px",
    fontWeight: "600",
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

  registerText: {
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

export default Login;
