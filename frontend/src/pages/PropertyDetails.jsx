import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/Api";
import { getImageUrl } from "../services/Api";

function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  // Favorites
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] =
    useState(false);

  // Booking
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [paymentLoading, setPaymentLoading] = useState(false);

  // Load property
  useEffect(() => {
    async function loadProperty() {
      try {
        const response = await api.get(
          `/accommodations/${id}`
        );

        setProperty(response.data);
      } catch (error) {
        console.error(
          "Failed to load property:",
          error
        );
      } finally {
        setLoading(false);
      }
    }

    loadProperty();
  }, [id]);

  // Check favorite
  useEffect(() => {
    async function checkFavorite() {
      const token = localStorage.getItem("token");

      if (!token) {
        return;
      }

      try {
        const response = await api.get(
          "/favorites"
        );

        const favoriteExists =
          response.data.some(
            (favorite) =>
              favorite.property?._id === id
          );

        setIsFavorite(favoriteExists);
      } catch (error) {
        console.error(
          "Failed to check favorite:",
          error
        );
      }
    }

    checkFavorite();
  }, [id]);

  // Favorite button
  async function handleFavorite() {
    const token = localStorage.getItem("token");

    if (!token) {
      alert(
        "Please log in to save properties to your favorites."
      );

      navigate("/login");
      return;
    }

    try {
      setFavoriteLoading(true);

      if (isFavorite) {
        await api.delete(
          `/favorites/${id}`
        );

        setIsFavorite(false);
      } else {
        await api.post(
          `/favorites/${id}`
        );

        setIsFavorite(true);
      }
    } catch (error) {
      console.error(
        "Favorite error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Something went wrong."
      );
    } finally {
      setFavoriteLoading(false);
    }
  }

  // Calculate number of nights
  function calculateNights() {
    if (!checkIn || !checkOut) {
      return 0;
    }

    const start = new Date(checkIn);
    const end = new Date(checkOut);

    const difference =
      end.getTime() - start.getTime();

    const nights = Math.ceil(
      difference / (1000 * 60 * 60 * 24)
    );

    return nights > 0 ? nights : 0;
  }

  const nights = calculateNights();

  const totalPrice =
    nights *
    Number(property?.pricePerNight || 0);

  async function handleReserve() {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please log in to make a booking.");
    navigate("/login");
    return;
  }

  if (!checkIn || !checkOut || nights <= 0) {
    alert("Select a valid check-in and check-out date.");
    return;
  }

  if (guests < 1 || guests > Number(property.maxGuests)) {
    alert(`This property allows up to ${property.maxGuests} guests.`);
    return;
  }

  try {
    setPaymentLoading(true);

    const response = await api.post(
      "/payments/create-checkout-session",
      {
        property: property._id,
        checkIn,
        checkOut,
        guests: Number(guests),
        totalPrice,
      }
    );

    window.location.href =
      response.data.url;
  } catch (error) {
    console.error(
      "Payment error:",
      error
    );

    alert(
      error.response?.data?.message ||
        "Unable to start payment."
    );
  } finally {
    setPaymentLoading(false);
  }
}


  if (loading) {
    return (
      <div style={styles.center}>
        <h2>Loading property...</h2>
      </div>
    );
  }

  if (!property) {
    return (
      <div style={styles.center}>
        <h2>Property not found</h2>
      </div>
    );
  }

  const image =
    property.images?.length > 0
      ? getImageUrl(property.images[0])
      : "https://via.placeholder.com/800x500?text=No+Image";

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* IMAGE */}

        <img
          src={image}
          alt={property.title}
          style={styles.image}
        />

        {/* HEADER */}

        <div style={styles.header}>

          <div>
            <h1 style={styles.title}>
              {property.title}
            </h1>

            <p style={styles.location}>
              📍 {property.city},{" "}
              {property.country}
            </p>
          </div>

          <button
            onClick={handleFavorite}
            disabled={favoriteLoading}
            style={{
              ...styles.favoriteButton,
              color: isFavorite
                ? "#ff385c"
                : "#555",
            }}
          >
            {isFavorite
              ? "❤️ Saved"
              : "♡ Save"}
          </button>

        </div>

        {/* DESCRIPTION */}

        <div style={styles.section}>

          <h2>
            About this property
          </h2>

          <p>
            {property.description}
          </p>

        </div>

        {/* PROPERTY INFORMATION */}

        <div style={styles.section}>

          <h2>
            Property Information
          </h2>

          <div style={styles.infoGrid}>

            <div style={styles.infoItem}>
              <span>🏠</span>
              <strong>
                Property Type
              </strong>
              <span>
                {property.propertyType}
              </span>
            </div>

            <div style={styles.infoItem}>
              <span>🛏️</span>
              <strong>
                Bedrooms
              </strong>
              <span>
                {property.bedrooms}
              </span>
            </div>

            <div style={styles.infoItem}>
              <span>🛁</span>
              <strong>
                Bathrooms
              </strong>
              <span>
                {property.bathrooms}
              </span>
            </div>

            <div style={styles.infoItem}>
              <span>👥</span>
              <strong>
                Guests
              </strong>
              <span>
                {property.maxGuests}
              </span>
            </div>

          </div>

        </div>

        {/* ADDRESS */}

        <div style={styles.section}>

          <h2>Location</h2>

          <p>
            {property.address}
          </p>

          <p>
            {property.city},{" "}
            {property.country}
          </p>

        </div>

        {/* BOOKING */}

        <div style={styles.bookingSection}>

          <div style={styles.bookingHeader}>

            <div>
              <span style={styles.price}>
                R {property.pricePerNight}
              </span>

              <span>
                {" "}
                / night
              </span>
            </div>

          </div>

          {/* DATES */}

          <div style={styles.formGrid}>

            <div style={styles.formGroup}>

              <label>
                Check-in
              </label>

              <input
                type="date"
                value={checkIn}
                min={
                  new Date()
                    .toISOString()
                    .split("T")[0]
                }
                onChange={(e) =>
                  setCheckIn(e.target.value)
                }
                style={styles.input}
              />

            </div>

            <div style={styles.formGroup}>

              <label>
                Check-out
              </label>

              <input
                type="date"
                value={checkOut}
                min={
                  checkIn ||
                  new Date()
                    .toISOString()
                    .split("T")[0]
                }
                onChange={(e) =>
                  setCheckOut(e.target.value)
                }
                style={styles.input}
              />

            </div>

          </div>

          {/* GUESTS */}

          <div style={styles.formGroup}>

            <label>
              Guests
            </label>

            <select
              value={guests}
              onChange={(e) =>
                setGuests(
                  Number(e.target.value)
                )
              }
              style={styles.input}
            >
              {Array.from(
                {
                  length:
                    Number(
                      property.maxGuests
                    ) || 1,
                },
                (_, index) => (
                  <option
                    key={index + 1}
                    value={index + 1}
                  >
                    {index + 1}{" "}
                    {index === 0
                      ? "Guest"
                      : "Guests"}
                  </option>
                )
              )}
            </select>

          </div>

          {/* PRICE SUMMARY */}

          {nights > 0 && (
            <div style={styles.summary}>

              <div style={styles.summaryRow}>
                <span>
                  R{" "}
                  {property.pricePerNight}
                  {" "}×{" "}
                  {nights} nights
                </span>

                <strong>
                  R {totalPrice}
                </strong>
              </div>

              <div
                style={styles.totalRow}
              >
                <strong>
                  Total
                </strong>

                <strong>
                  R {totalPrice}
                </strong>
              </div>

            </div>
          )}

          {/* RESERVE BUTTON */}

         <button
  style={styles.bookButton}
  onClick={handleReserve}
  disabled={paymentLoading}
>
  {paymentLoading
    ? "Opening Stripe..."
    : "Reserve"}
</button>
        </div>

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
    maxWidth: "1000px",
    margin: "0 auto",
    background: "#fff",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow:
      "0 5px 20px rgba(0,0,0,0.08)",
  },

  image: {
    width: "100%",
    height: "500px",
    objectFit: "cover",
  },

  header: {
    padding: "25px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
  },

  title: {
    margin: 0,
    fontSize: "32px",
  },

  location: {
    color: "#666",
    marginTop: "8px",
  },

  favoriteButton: {
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: "25px",
    padding: "12px 20px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
  },

  section: {
    padding: "25px",
    borderTop: "1px solid #eee",
  },

  infoGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(4, 1fr)",
    gap: "20px",
    marginTop: "20px",
  },

  infoItem: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  bookingSection: {
    borderTop: "1px solid #eee",
    padding: "25px",
  },

  bookingHeader: {
    marginBottom: "20px",
  },

  price: {
    fontSize: "24px",
    fontWeight: "700",
  },

  formGrid: {
    display: "grid",
    gridTemplateColumns:
      "1fr 1fr",
    gap: "15px",
    marginBottom: "15px",
  },

  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginBottom: "15px",
  },

  input: {
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "16px",
    background: "#fff",
  },

  summary: {
    borderTop: "1px solid #eee",
    marginTop: "10px",
    paddingTop: "20px",
    marginBottom: "20px",
  },

  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
  },

  totalRow: {
    borderTop: "1px solid #eee",
    paddingTop: "15px",
    display: "flex",
    justifyContent: "space-between",
    fontSize: "18px",
  },

  bookButton: {
    width: "100%",
    background: "#ff385c",
    color: "#fff",
    border: "none",
    padding: "15px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "17px",
  },

  center: {
    minHeight: "60vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
};

export default PropertyDetails;
