import { Link, useNavigate } from "react-router-dom";
import { FaAirbnb, FaUserCircle } from "react-icons/fa";
import { FiMenu } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
  <FaAirbnb />
  Airbnb
</Link>

      {/* SEARCH */}
      <div className="search">
        <input
          type="text"
          placeholder="Search destinations..."
        />
      </div>

      {/* NAVIGATION */}
      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/listings">
          Listings
        </Link>

        {/* GUEST / LOGGED-IN DASHBOARD */}
        {user?.role === "guest" && (
  <Link to="/dashboard">
    Guest Dashboard
  </Link>
)}

        {/* FAVORITES */}
        {user && (
          <Link to="/favorites">
            Favorites
          </Link>
        )}

        {/* BOOKINGS */}
        {user && (
          <Link to="/my-bookings">
            My Bookings
          </Link>
        )}

        {/* HOST DASHBOARD */}
        {user?.role === "host" && (
  <Link to="/host">
    Host Dashboard
  </Link>
)}

        {/* ADMIN */}
        {user?.role === "admin" && (
          <Link to="/host">
            Admin
          </Link>
        )}

        {/* LOGGED-IN USER */}
        {user ? (
          <>
            <span className="welcome">
              Welcome,{" "}
              {user.firstName ||
                user.name ||
                "User"}
            </span>

            {user?.role === "guest" && (
  <Link to="/become-host">
    Become a Host
  </Link>
)}

            <button
              onClick={handleLogout}
              className="logout-btn"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>

            <button className="user-btn">
              <FiMenu />
              <FaUserCircle />
            </button>
          </>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
