import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/Api";

function UserDashboard() {
  const [bookings, setBookings] = useState([]);
  const [properties, setProperties] = useState([]);

  const [loadingBookings, setLoadingBookings] =
    useState(true);

  const [loadingProperties, setLoadingProperties] =
    useState(true);

  const [bookingError, setBookingError] =
    useState("");

  const [propertyError, setPropertyError] =
    useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      // Load bookings
      try {
        const bookingResponse =
          await api.get("/bookings/my");

        if (!cancelled) {
          setBookings(
            bookingResponse.data || []
          );
        }
      } catch (error) {
        console.error(
          "Failed to load bookings:",
          error
        );

        if (!cancelled) {
          setBookingError(
            "Could not load your bookings."
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingBookings(false);
        }
      }

      // Load newly listed accommodations
      try {
        const propertyResponse =
          await api.get("/accommodations");

        if (!cancelled) {
          const latest =
            propertyResponse.data || [];

          setProperties(
            latest.slice(0, 6)
          );
        }
      } catch (error) {
        console.error(
          "Failed to load properties:",
          error
        );

        if (!cancelled) {
          setPropertyError(
            "Could not load accommodations."
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingProperties(false);
        }
      }
    }

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div style={styles.page}>

      <div style={styles.container}>

        {/* HEADER */}

        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>
              User Dashboard
            </h1>

            <p style={styles.subtitle}>
              Manage your trips and discover
              newly listed accommodations.
            </p>
          </div>

          <Link
            to="/listings"
            style={styles.exploreButton}
          >
            Explore Properties
          </Link>
        </div>

        {/* BOOKINGS */}

        <section style={styles.section}>

          <div style={styles.sectionHeader}>
            <h2>
              My Bookings
            </h2>

            <Link
              to="/my-bookings"
              style={styles.viewAll}
            >
              View all
            </Link>
          </div>

          {loadingBookings ? (
            <p>Loading bookings...</p>
          ) : bookingError ? (
            <p style={styles.error}>
              {bookingError}
            </p>
          ) : bookings.length === 0 ? (
            <div style={styles.empty}>
              <h3>
                You don't have any bookings yet.
              </h3>

              <p>
                Find a property and make your
                first reservation.
              </p>

              <Link
                to="/listings"
                style={styles.primaryButton}
              >
                Find a Property
              </Link>
            </div>
          ) : (
            <div style={styles.bookingList}>

              {bookings.slice(0, 5).map(
                (booking) => (
                  <div
                    key={booking._id}
                    style={styles.bookingCard}
                  >

                    <div>
                      <h3>
                        {booking.property?.title ||
                          "Property"}
                      </h3>

                      <p>
                        {booking.property?.city ||
                          ""}
                      </p>
                    </div>

                    <div>
                      <strong>
                        Check-in
                      </strong>

                      <p>
                        {formatDate(
                          booking.checkIn
                        )}
                      </p>
                    </div>

                    <div>
                      <strong>
                        Check-out
                      </strong>

                      <p>
                        {formatDate(
                          booking.checkOut
                        )}
                      </p>
                    </div>

                    <div>
                      <strong>
                        Status
                      </strong>

                      <p
                        style={{
                          ...styles.status,
                          background:
                            getStatusBackground(
                              booking.status
                            ),
                        }}
                      >
                        {booking.status}
                      </p>
                    </div>

                  </div>
                )
              )}

            </div>
          )}

        </section>

        {/* NEW ACCOMMODATIONS */}

        <section style={styles.section}>

          <div style={styles.sectionHeader}>
            <h2>
              Newly Listed Accommodations
            </h2>

            <Link
              to="/listings"
              style={styles.viewAll}
            >
              View all
            </Link>
          </div>

          {loadingProperties ? (
            <p>
              Loading accommodations...
            </p>
          ) : propertyError ? (
            <p style={styles.error}>
              {propertyError}
            </p>
          ) : properties.length === 0 ? (
            <div style={styles.empty}>
              <h3>
                No accommodations yet.
              </h3>

              <p>
                New properties will appear here
                when they are listed.
              </p>
            </div>
          ) : (
            <div style={styles.propertyGrid}>

              {properties.map(
                (property) => (
                  <Link
                    key={property._id}
                    to={`/property/${property._id}`}
                    style={styles.propertyCard}
                  >

                    <img
                      src={getPropertyImage(
                        property
                      )}
                      alt={property.title}
                      style={styles.propertyImage}
                    />

                    <div
                      style={
                        styles.propertyInfo
                      }
                    >

                      <h3>
                        {property.title}
                      </h3>

                      <p
                        style={
                          styles.location
                        }
                      >
                        {property.city},{" "}
                        {property.country}
                      </p>

                      <p>
                        <strong>
                          R{" "}
                          {
                            property.pricePerNight
                          }
                        </strong>{" "}
                        / night
                      </p>

                    </div>

                  </Link>
                )
              )}

            </div>
          )}

        </section>

      </div>

    </div>
  );
}


/* =========================
   HELPERS
========================= */

function formatDate(date) {
  if (!date) return "N/A";

  return new Date(
    date
  ).toLocaleDateString();
}


function getPropertyImage(property) {
  if (
    property.images &&
    property.images.length > 0
  ) {
    const image =
      property.images[0];

    if (
      image.startsWith("http")
    ) {
      return image;
    }

    return `http://localhost:5001/${image}`;
  }

  return "https://via.placeholder.com/600x400?text=No+Image";
}


function getStatusBackground(status) {
  if (status === "Confirmed") {
    return "#e8f5e9";
  }

  if (status === "Cancelled") {
    return "#ffebee";
  }

  return "#fff8e1";
}


/* =========================
   STYLES
========================= */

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
    marginBottom: "40px",
  },

  title: {
    margin: 0,
    fontSize: "34px",
  },

  subtitle: {
    color: "#666",
    marginTop: "8px",
  },

  exploreButton: {
    background: "#ff385c",
    color: "#fff",
    padding: "13px 20px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600",
  },

  section: {
    background: "#fff",
    padding: "25px",
    borderRadius: "16px",
    marginBottom: "30px",
    boxShadow:
      "0 3px 15px rgba(0,0,0,0.06)",
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  viewAll: {
    color: "#ff385c",
    textDecoration: "none",
    fontWeight: "600",
  },

  bookingList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  bookingCard: {
    display: "grid",
    gridTemplateColumns:
      "2fr 1fr 1fr 1fr",
    gap: "20px",
    alignItems: "center",
    padding: "18px",
    border: "1px solid #eee",
    borderRadius: "10px",
  },

  status: {
    display: "inline-block",
    padding: "5px 10px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
  },

  propertyGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(3, 1fr)",
    gap: "20px",
  },

  propertyCard: {
    textDecoration: "none",
    color: "#222",
    border: "1px solid #eee",
    borderRadius: "12px",
    overflow: "hidden",
    background: "#fff",
  },

  propertyImage: {
    width: "100%",
    height: "210px",
    objectFit: "cover",
  },

  propertyInfo: {
    padding: "15px",
  },

  location: {
    color: "#666",
  },

  empty: {
    textAlign: "center",
    padding: "35px",
    background: "#fafafa",
    borderRadius: "10px",
  },

  primaryButton: {
    display: "inline-block",
    marginTop: "10px",
    padding: "11px 18px",
    background: "#ff385c",
    color: "#fff",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600",
  },

  error: {
    color: "#c62828",
  },
};

export default UserDashboard;