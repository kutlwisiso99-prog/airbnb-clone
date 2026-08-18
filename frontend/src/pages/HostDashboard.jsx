import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/Api";

function HostDashboard() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadHostData() {
      try {
        const [bookingsResponse, propertiesResponse] =
          await Promise.all([
            api.get("/bookings/host"),
            api.get("/accommodations/my-properties"),
          ]);

        if (!cancelled) {
          setBookings(bookingsResponse.data);
          setProperties(propertiesResponse.data);
          setLoading(false);
        }
      } catch (error) {
        console.error(
          "Failed to load host dashboard:",
          error
        );

        if (!cancelled) {
          setLoading(false);

          if (
            error.response?.status === 401
          ) {
            navigate("/login");
          }
        }
      }
    }

    Promise.resolve().then(loadHostData);

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  function formatDate(date) {
    return new Date(date).toLocaleDateString(
      "en-ZA",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  }

  const confirmedBookings =
    bookings.filter(
      (booking) =>
        booking.status === "Confirmed"
    ).length;

  const cancelledBookings =
    bookings.filter(
      (booking) =>
        booking.status === "Cancelled"
    ).length;

  const totalRevenue =
    bookings
      .filter(
        (booking) =>
          booking.status !== "Cancelled"
      )
      .reduce(
        (total, booking) =>
          total +
          Number(
            booking.totalPrice || 0
          ),
        0
      );

  if (loading) {
    return (
      <div style={styles.center}>
        <h2>
          Loading host dashboard...
        </h2>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* HEADER */}

        <div style={styles.header}>
          <div>
            <h1>
              Host Dashboard
            </h1>

            <p style={styles.subtitle}>
              Manage your properties and
              bookings.
            </p>
          </div>

          <Link
            to="/add-property"
            style={styles.addButton}
          >
            + Add Property
          </Link>
        </div>

        {/* STATISTICS */}

        <div style={styles.statsGrid}>

          <div style={styles.statCard}>
            <span style={styles.statIcon}>
              🏠
            </span>

            <div>
              <p style={styles.statLabel}>
                Properties
              </p>

              <h2>
                {properties.length}
              </h2>
            </div>
          </div>

          <div style={styles.statCard}>
            <span style={styles.statIcon}>
              📅
            </span>

            <div>
              <p style={styles.statLabel}>
                Confirmed Bookings
              </p>

              <h2>
                {confirmedBookings}
              </h2>
            </div>
          </div>

          <div style={styles.statCard}>
            <span style={styles.statIcon}>
              💰
            </span>

            <div>
              <p style={styles.statLabel}>
                Revenue
              </p>

              <h2>
                R{" "}
                {totalRevenue.toLocaleString(
                  "en-ZA"
                )}
              </h2>
            </div>
          </div>

          <div style={styles.statCard}>
            <span style={styles.statIcon}>
              ❌
            </span>

            <div>
              <p style={styles.statLabel}>
                Cancelled
              </p>

              <h2>
                {cancelledBookings}
              </h2>
            </div>
          </div>

        </div>

        {/* BOOKINGS */}

        <section style={styles.section}>

          <div style={styles.sectionHeader}>
            <div>
              <h2>
                Guest Bookings
              </h2>

              <p style={styles.muted}>
                Reservations for your
                properties.
              </p>
            </div>
          </div>

          {bookings.length === 0 ? (
            <div style={styles.empty}>
              <div style={styles.emptyIcon}>
                📅
              </div>

              <h3>
                No bookings yet
              </h3>

              <p>
                When guests book your
                properties, they'll appear
                here.
              </p>
            </div>
          ) : (
            <div style={styles.bookingList}>

              {bookings.map(
                (booking) => {
                  const property =
                    booking.property;

                  const guest =
                    booking.guest;

                  return (
                    <div
                      key={booking._id}
                      style={
                        styles.bookingCard
                      }
                    >

                      <div
                        style={
                          styles.bookingMain
                        }
                      >

                        <div>
                          <h3>
                            {property?.title ||
                              "Property"}
                          </h3>

                          <p
                            style={
                              styles.muted
                            }
                          >
                            📍{" "}
                            {property?.city ||
                              "Unknown location"}
                          </p>
                        </div>

                        <span
                          style={{
                            ...styles.status,
                            ...(booking.status ===
                            "Cancelled"
                              ? styles.cancelled
                              : styles.confirmed),
                          }}
                        >
                          {booking.status}
                        </span>

                      </div>

                      <div
                        style={
                          styles.bookingDetails
                        }
                      >

                        <div>
                          <strong>
                            Guest
                          </strong>

                          <span>
                            {guest?.name ||
                              "Unknown guest"}
                          </span>

                          {guest?.email && (
                            <small>
                              {guest.email}
                            </small>
                          )}
                        </div>

                        <div>
                          <strong>
                            Check-in
                          </strong>

                          <span>
                            {formatDate(
                              booking.checkIn
                            )}
                          </span>
                        </div>

                        <div>
                          <strong>
                            Check-out
                          </strong>

                          <span>
                            {formatDate(
                              booking.checkOut
                            )}
                          </span>
                        </div>

                        <div>
                          <strong>
                            Guests
                          </strong>

                          <span>
                            {booking.guests ||
                              1}
                          </span>
                        </div>

                        <div>
                          <strong>
                            Total
                          </strong>

                          <span>
                            R{" "}
                            {Number(
                              booking.totalPrice ||
                                0
                            ).toLocaleString(
                              "en-ZA"
                            )}
                          </span>
                        </div>

                      </div>

                    </div>
                  );
                }
              )}

            </div>
          )}

        </section>

        {/* MY PROPERTIES */}

        <section style={styles.section}>

          <div style={styles.sectionHeader}>
            <div>
              <h2>
                My Properties
              </h2>

              <p style={styles.muted}>
                Properties you are hosting.
              </p>
            </div>

            <Link
              to="/add-property"
              style={styles.smallButton}
            >
              Add Property
            </Link>
          </div>

          {properties.length === 0 ? (
            <div style={styles.empty}>
              <h3>
                You haven't added any
                properties yet.
              </h3>

              <Link
                to="/add-property"
                style={styles.primaryButton}
              >
                Add Your First Property
              </Link>
            </div>
          ) : (
            <div
              style={
                styles.propertyGrid
              }
            >
              {properties.map(
                (property) => {
                  const image =
                    property.images
                      ?.length > 0
                      ? `http://localhost:5001/${property.images[0]}`
                      : "https://via.placeholder.com/400x250?text=No+Image";

                  return (
                    <div
                      key={property._id}
                      style={
                        styles.propertyCard
                      }
                    >
                      <img
                        src={image}
                        alt={
                          property.title
                        }
                        style={
                          styles.propertyImage
                        }
                      />

                      <div
                        style={
                          styles.propertyContent
                        }
                      >
                        <h3>
                          {property.title}
                        </h3>

                        <p
                          style={
                            styles.muted
                          }
                        >
                          {property.city},{" "}
                          {property.country}
                        </p>

                        <strong>
                          R{" "}
                          {
                            property.pricePerNight
                          }
                          {" "}
                          / night
                        </strong>

                        <Link
                          to={`/property/${property._id}`}
                          style={
                            styles.viewButton
                          }
                        >
                          View Property
                        </Link>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          )}

        </section>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f7f7f7",
    padding: "40px 20px",
  },

  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    marginBottom: "30px",
  },

  subtitle: {
    color: "#666",
    marginTop: "5px",
  },

  addButton: {
    background: "#ff385c",
    color: "#fff",
    textDecoration: "none",
    padding: "13px 20px",
    borderRadius: "8px",
    fontWeight: "600",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(4, 1fr)",
    gap: "20px",
    marginBottom: "30px",
  },

  statCard: {
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    boxShadow:
      "0 3px 12px rgba(0,0,0,0.06)",
  },

  statIcon: {
    fontSize: "30px",
  },

  statLabel: {
    color: "#666",
    margin: 0,
    fontSize: "14px",
  },

  section: {
    background: "#fff",
    borderRadius: "14px",
    padding: "25px",
    marginBottom: "30px",
    boxShadow:
      "0 3px 12px rgba(0,0,0,0.06)",
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  muted: {
    color: "#666",
  },

  bookingList: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  bookingCard: {
    border: "1px solid #eee",
    borderRadius: "10px",
    padding: "20px",
  },

  bookingMain: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "20px",
  },

  bookingDetails: {
    display: "grid",
    gridTemplateColumns:
      "repeat(5, 1fr)",
    gap: "20px",
    marginTop: "20px",
    paddingTop: "20px",
    borderTop: "1px solid #eee",
  },

  status: {
    padding: "7px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
  },

  confirmed: {
    background: "#e8f7ee",
    color: "#16834b",
  },

  cancelled: {
    background: "#fce8eb",
    color: "#c62845",
  },

  propertyGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(3, 1fr)",
    gap: "20px",
  },

  propertyCard: {
    border: "1px solid #eee",
    borderRadius: "12px",
    overflow: "hidden",
  },

  propertyImage: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  },

  propertyContent: {
    padding: "15px",
  },

  viewButton: {
    display: "block",
    marginTop: "15px",
    textAlign: "center",
    background: "#222",
    color: "#fff",
    padding: "10px",
    borderRadius: "7px",
    textDecoration: "none",
  },

  smallButton: {
    background: "#222",
    color: "#fff",
    padding: "10px 15px",
    borderRadius: "7px",
    textDecoration: "none",
  },

  primaryButton: {
    display: "inline-block",
    background: "#ff385c",
    color: "#fff",
    padding: "12px 18px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600",
  },

  empty: {
    textAlign: "center",
    padding: "50px 20px",
    border: "1px dashed #ddd",
    borderRadius: "10px",
  },

  emptyIcon: {
    fontSize: "40px",
  },

  center: {
    minHeight: "60vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
};

export default HostDashboard;