import { useEffect, useState } from "react";
import api from "../services/Api.js"
import PropertyCard from "../components/PropertyCard.jsx";

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function loadProperties() {
      try {
        const { data } = await api.get("/accommodations");

        if (!ignore) {
          setProperties(data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadProperties();

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) {
    return <h2>Loading properties...</h2>;
  }

  return (
    <div className="container">
      <h1></h1>

      <div className="property-grid">
        {properties.map((property) => (
          <PropertyCard key={property._id} property={property} />
        ))}
      </div>
    </div>
  );
}