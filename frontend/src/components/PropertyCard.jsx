import { Link } from "react-router-dom";
import "./PropertyCard.css";
import { getImageUrl } from "../services/Api";

export default function PropertyCard({ property }) {
  const image =
    property.images && property.images.length > 0
      ? getImageUrl(property.images[0])
      : "https://via.placeholder.com/400x250?text=No+Image";

  return (
    <Link
      to={`/property/${property._id}`}
      className="property-link"
    >
      <div className="property-card">
        <img
          src={image}
          alt={property.title}
          className="property-image"
        />

        <div className="property-info">
          <h3>{property.title}</h3>

          <p>
            {property.city}, {property.country}
          </p>

          <p className="price">
            <strong>R {property.pricePerNight}</strong> / night
          </p>
        </div>
      </div>
    </Link>
  );
}
