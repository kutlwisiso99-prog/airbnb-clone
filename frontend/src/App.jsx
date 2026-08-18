import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Footer from "./components/footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Listings from "./pages/Listings";
import PropertyDetails from "./pages/PropertyDetails";
import Favorites from "./pages/Favorites";
import HostDashboard from "./pages/HostDashboard";
import AddProperty from "./pages/AddProperty";
import EditProperty from "./pages/EditProperty";
import NotFound from "./pages/NotFound";
import MyBookings from "./pages/MyBookings";
import UserDashboard from "./pages/UserDashboard";
import BecomeHost from "./pages/BecomeHost";

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        {/* =========================
            PUBLIC ROUTES
        ========================= */}

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/listings"
          element={<Listings />}
        />

        <Route
          path="/property/:id"
          element={<PropertyDetails />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        

        {/* =========================
            GUEST / USER ROUTES
        ========================= */}

       <Route
  path="/dashboard"
  element={
    <ProtectedRoute allowedRoles={["guest"]}>
      <UserDashboard />
    </ProtectedRoute>
  }
/>

        <Route
          path="/favorites"
          element={
            <ProtectedRoute
              allowedRoles={[
                "guest",
                "host",
                "admin",
              ]}
            >
              <Favorites />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute
              allowedRoles={[
                "guest",
                "host",
                "admin",
              ]}
            >
              <MyBookings />
            </ProtectedRoute>
          }
        />

        <Route
  path="/become-host"
  element={
    <ProtectedRoute>
      <BecomeHost />
    </ProtectedRoute>
  }
/>

        {/* =========================
            HOST ROUTES
        ========================= */}

       <Route
  path="/host"
  element={
    <ProtectedRoute allowedRoles={["host", "admin"]}>
      <HostDashboard />
    </ProtectedRoute>
  }
/>
        <Route
  path="/add-property"
  element={
    <ProtectedRoute allowedRoles={["host", "admin"]}>
      <AddProperty />
    </ProtectedRoute>
  }
/>

        <Route
          path="/edit-property/:id"
          element={
            <ProtectedRoute
              allowedRoles={[
                "host",
                "admin",
              ]}
            >
              <EditProperty />
            </ProtectedRoute>
          }
        />

        {/* =========================
            404
        ========================= */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

      <Footer />
    </>
  );
}

export default App;
