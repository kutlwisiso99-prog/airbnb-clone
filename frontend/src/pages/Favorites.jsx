import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/Api.js";
import { getImageUrl } from "../services/Api.js";

function Favorites() {
  const navigate = useNavigate();

  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadFavorites() {
      try {
        const response = await api.get("/favorites");

        if (!cancelled) {
          setFavorites(response.data);
          setLoading(false);
        }
      } catch (error) {
        console.error(
          "Failed to load favorites:",
          error
        );

        if (!cancelled) {
          setLoading(false);

          if (error.response?.status === 401) {
            navigate("/login");
          }
        }
      }
    }

    // Run asynchronously after the effect starts.
    Promise.resolve().then(loadFavorites);

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  async function removeFavorite(propertyId) {
    try {
      await api.delete(`/favorites/${propertyId}`);

      setFavorites((previous) =>
        previous.filter(
          (favorite) =>
            favorite.property?._id !== propertyId
        )
      );
    } catch (error) {
      console.error(
        "Failed to remove favorite:",
        error
      );

      alert("Failed to remove favorite.");
    }
  }

  if (loading) {
    return (
      <div style={styles.center}>
        <h2>Loading favorites...</h2>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <h1>❤️ Your Favorites</h1>

        <p style={styles.subtitle}>
          Properties you've saved for later.
        </p>

        {favorites.length === 0 ? (
          <div style={styles.empty}>

            <div style={styles.emptyIcon}>
              ❤️
            </div>

            <h2>No favorites yet</h2>

            <p>
              When you find a property you love,
              save it here.
            </p>

            <Link
              to="/listings"
              style={styles.browseButton}
            >
              Browse Properties
            </Link>

          </div>
        ) : (
          <div style={styles.grid}>

            {favorites.map((favorite) => {
              const property = favorite.property;

              if (!property) {
                return null;
              }

              const image =
                property.images?.length > 0
                  ? getImageUrl(property.images[0])
                  : "https://via.placeholder.com/400x250?text=No+Image";

              return (
                <div
                  key={favorite._id}
                  style={styles.card}
                >

                  <img
                    src={image}
                    alt={property.title}
                    style={styles.image}
                  />

                  <div style={styles.cardBody}>

                    <div style={styles.cardHeader}>

                      <div>
                        <h2>
                          {property.title}
                        </h2>

                        <p>
                          📍 {property.city},{" "}
                          {property.country}
                        </p>
                      </div>

                      <button
                        onClick={() =>
                          removeFavorite(
                            property._id
                          )
                        }
                        style={styles.removeButton}
                        aria-label="Remove from favorites"
                      >
                        ❤️
                      </button>

                    </div>

                    <p style={styles.description}>
                      {property.description}
                    </p>

                    <div style={styles.details}>

                      <span>
                        🛏️ {property.bedrooms} bedrooms
                      </span>

                      <span>
                        👥 {property.maxGuests} guests
                      </span>

                    </div>

                    <div style={styles.cardFooter}>

                      <strong>
                        R {property.pricePerNight}
                        {" "}
                        <small>/ night</small>
                      </strong>

                      <Link
                        to={`/property/${property._id}`}
                        style={styles.viewButton}
                      >
                        View Property
                      </Link>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>
        )}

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

  subtitle: {
    color: "#666",
    marginBottom: "30px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "25px",
  },

  card: {
    background: "#fff",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow:
      "0 5px 15px rgba(0,0,0,0.08)",
  },

  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
  },

  cardBody: {
    padding: "20px",
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
  },

  removeButton: {
    border: "none",
    background: "transparent",
    fontSize: "22px",
    cursor: "pointer",
  },

  description: {
    color: "#666",
    lineHeight: "1.5",
  },

  details: {
    display: "flex",
    gap: "15px",
    margin: "15px 0",
    fontSize: "14px",
  },

  cardFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
  },

  viewButton: {
    background: "#ff385c",
    color: "#fff",
    padding: "10px 15px",
    borderRadius: "8px",
    textDecoration: "none",
    fontSize: "14px",
  },

  empty: {
    background: "#fff",
    padding: "80px 20px",
    textAlign: "center",
    borderRadius: "15px",
  },

  emptyIcon: {
    fontSize: "50px",
    marginBottom: "15px",
  },

  browseButton: {
    display: "inline-block",
    marginTop: "20px",
    background: "#ff385c",
    color: "#fff",
    padding: "13px 20px",
    borderRadius: "8px",
    textDecoration: "none",
  },

  center: {
    minHeight: "60vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
};

export default Favorites;
