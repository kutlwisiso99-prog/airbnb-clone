import { useEffect, useState } from "react";
import api from "../services/Api.js";
import { getImageUrl } from "../services/Api.js";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBookings() {
      try {
        const { data } = await api.get("/bookings/my");
        setBookings(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchBookings();
  }, []);

  async function cancelBooking(id) {
    const confirmCancel = window.confirm(
      "Cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      await api.put(`/bookings/${id}/cancel`);

      setBookings((prev) =>
        prev.map((booking) =>
          booking._id === id
            ? { ...booking, status: "Cancelled" }
            : booking
        )
      );
    } catch (error) {
      console.error(error);
      alert("Unable to cancel booking.");
    }
  }

  if (loading) {
    return (
      <h2 style={{ padding: "40px" }}>
        Loading bookings...
      </h2>
    );
  }

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <h1>My Bookings</h1>

      {bookings.length === 0 ? (
        <p>You have no bookings.</p>
      ) : (
        bookings.map((booking) => {
          const property = booking.property;

          const image =
            property.images?.length > 0
              ? getImageUrl(property.images[0])
              : "https://via.placeholder.com/400x250?text=No+Image";

          return (
            <div
              key={booking._id}
              style={{
                display: "flex",
                gap: "25px",
                background: "#fff",
                borderRadius: "15px",
                marginBottom: "25px",
                overflow: "hidden",
                boxShadow: "0 5px 15px rgba(0,0,0,.1)",
              }}
            >
              <img
                src={image}
                alt={property.title}
                style={{
                  width: "320px",
                  height: "220px",
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: "20px", flex: 1 }}>
                <h2>{property.title}</h2>

                <p>
                  📍 {property.city}, {property.country}
                </p>

                <p>
                  📅 Check In:
                  {" "}
                  {new Date(
                    booking.checkIn
                  ).toLocaleDateString()}
                </p>

                <p>
                  📅 Check Out:
                  {" "}
                  {new Date(
                    booking.checkOut
                  ).toLocaleDateString()}
                </p>

                <p>
                  💰 Total Price:
                  {" "}
                  <strong>
                    R {booking.totalPrice}
                  </strong>
                </p>

                <p>
                  Status:
                  {" "}
                  <strong>
                    {booking.status}
                  </strong>
                </p>

                {booking.status !== "Cancelled" && (
                  <button
                    onClick={() =>
                      cancelBooking(booking._id)
                    }
                    style={{
                      marginTop: "20px",
                      background: "#ff385c",
                      color: "white",
                      border: "none",
                      padding: "12px 20px",
                      borderRadius: "8px",
                      cursor: "pointer",
                    }}
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default MyBookings;
