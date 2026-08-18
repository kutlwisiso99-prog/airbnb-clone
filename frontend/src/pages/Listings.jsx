import { useEffect, useState } from "react";
import api from "../services/Api.js";
import PropertyCard from "../components/PropertyCard";
import "./Listings.css";

function Listings() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");

  // Filters
  const [propertyType, setPropertyType] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [guests, setGuests] = useState("");
  const [rating, setRating] = useState("");

  // Sorting
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    async function loadProperties() {
      try {
        const response = await api.get("/accommodations");

        setProperties(response.data);
      } catch (error) {
        console.error(
          "Failed to load properties:",
          error
        );
      } finally {
        setLoading(false);
      }
    }

    loadProperties();
  }, []);

  const filteredProperties = properties
    .filter((property) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        !searchText ||
        property.title
          ?.toLowerCase()
          .includes(searchText) ||
        property.city
          ?.toLowerCase()
          .includes(searchText) ||
        property.country
          ?.toLowerCase()
          .includes(searchText);

      const matchesCity =
        !city ||
        property.city
          ?.toLowerCase()
          .includes(city.toLowerCase());

      const matchesCountry =
        !country ||
        property.country
          ?.toLowerCase()
          .includes(country.toLowerCase());

      const matchesType =
        !propertyType ||
        property.propertyType === propertyType;

      const matchesMinPrice =
        !minPrice ||
        Number(property.pricePerNight) >=
          Number(minPrice);

      const matchesMaxPrice =
        !maxPrice ||
        Number(property.pricePerNight) <=
          Number(maxPrice);

      const matchesBedrooms =
        !bedrooms ||
        Number(property.bedrooms) >=
          Number(bedrooms);

      const matchesBathrooms =
        !bathrooms ||
        Number(property.bathrooms) >=
          Number(bathrooms);

      const matchesGuests =
        !guests ||
        Number(property.maxGuests) >=
          Number(guests);

      const matchesRating =
        !rating ||
        Number(property.rating || 0) >=
          Number(rating);

      return (
        matchesSearch &&
        matchesCity &&
        matchesCountry &&
        matchesType &&
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesBedrooms &&
        matchesBathrooms &&
        matchesGuests &&
        matchesRating
      );
    })
    .sort((a, b) => {
      if (sortBy === "lowest") {
        return (
          Number(a.pricePerNight) -
          Number(b.pricePerNight)
        );
      }

      if (sortBy === "highest") {
        return (
          Number(b.pricePerNight) -
          Number(a.pricePerNight)
        );
      }

      if (sortBy === "rating") {
        return (
          Number(b.rating || 0) -
          Number(a.rating || 0)
        );
      }

      if (sortBy === "bedrooms") {
        return (
          Number(b.bedrooms || 0) -
          Number(a.bedrooms || 0)
        );
      }

      // Newest
      return (
        new Date(b.createdAt) -
        new Date(a.createdAt)
      );
    });

  function clearFilters() {
    setSearch("");
    setCity("");
    setCountry("");
    setPropertyType("");
    setMinPrice("");
    setMaxPrice("");
    setBedrooms("");
    setBathrooms("");
    setGuests("");
    setRating("");
    setSortBy("newest");
  }

  if (loading) {
    return (
      <div className="listings-page">
        <h2>Loading properties...</h2>
      </div>
    );
  }

  return (
    <div className="listings-page">

      <div className="listings-header">
        <h1>Find your perfect stay 🏡</h1>

        <p>
          Search and filter properties to find
          your ideal accommodation.
        </p>
      </div>

      {/* LOCATION SEARCH */}

      <div className="location-search">

        <div className="search-field">
          <label>🔍 Where</label>

          <input
            type="text"
            placeholder="City, country or property"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <div className="search-field">
          <label>📍 City</label>

          <input
            type="text"
            placeholder="Cape Town"
            value={city}
            onChange={(e) =>
              setCity(e.target.value)
            }
          />
        </div>

        <div className="search-field">
          <label>🌍 Country</label>

          <input
            type="text"
            placeholder="South Africa"
            value={country}
            onChange={(e) =>
              setCountry(e.target.value)
            }
          />
        </div>

      </div>

      {/* ADVANCED FILTERS */}

      <div className="advanced-filters">

        <div className="filter-group">
          <label>Property Type</label>

          <select
            value={propertyType}
            onChange={(e) =>
              setPropertyType(e.target.value)
            }
          >
            <option value="">All Types</option>
            <option value="Apartment">
              Apartment
            </option>
            <option value="House">
              House
            </option>
            <option value="Villa">
              Villa
            </option>
            <option value="Cabin">
              Cabin
            </option>
            <option value="Cottage">
              Cottage
            </option>
            <option value="Loft">
              Loft
            </option>
            <option value="Studio">
              Studio
            </option>
            <option value="Guest House">
              Guest House
            </option>
            <option value="Hotel">
              Hotel
            </option>
            <option value="Beach House">
              Beach House
            </option>
            <option value="Luxury Home">
              Luxury Home
            </option>
          </select>
        </div>

        <div className="filter-group">
          <label>Minimum Price</label>

          <input
            type="number"
            min="0"
            placeholder="R0"
            value={minPrice}
            onChange={(e) =>
              setMinPrice(e.target.value)
            }
          />
        </div>

        <div className="filter-group">
          <label>Maximum Price</label>

          <input
            type="number"
            min="0"
            placeholder="R5000"
            value={maxPrice}
            onChange={(e) =>
              setMaxPrice(e.target.value)
            }
          />
        </div>

        <div className="filter-group">
          <label>Bedrooms</label>

          <select
            value={bedrooms}
            onChange={(e) =>
              setBedrooms(e.target.value)
            }
          >
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Bathrooms</label>

          <select
            value={bathrooms}
            onChange={(e) =>
              setBathrooms(e.target.value)
            }
          >
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Guests</label>

          <select
            value={guests}
            onChange={(e) =>
              setGuests(e.target.value)
            }
          >
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="4">4+</option>
            <option value="6">6+</option>
            <option value="8">8+</option>
            <option value="10">10+</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Rating</label>

          <select
            value={rating}
            onChange={(e) =>
              setRating(e.target.value)
            }
          >
            <option value="">Any Rating</option>
            <option value="3">3+ ⭐</option>
            <option value="4">4+ ⭐</option>
            <option value="4.5">4.5+ ⭐</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Sort By</label>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value)
            }
          >
            <option value="newest">
              Newest
            </option>

            <option value="lowest">
              Price: Low → High
            </option>

            <option value="highest">
              Price: High → Low
            </option>

            <option value="rating">
              Highest Rated
            </option>

            <option value="bedrooms">
              Most Bedrooms
            </option>
          </select>
        </div>

        <button
          className="clear-button"
          onClick={clearFilters}
        >
          Reset Filters
        </button>

      </div>

      {/* RESULTS */}

      <div className="results-header">
        <h2>
          {filteredProperties.length}{" "}
          {filteredProperties.length === 1
            ? "property"
            : "properties"}{" "}
          found
        </h2>
      </div>

      {filteredProperties.length === 0 ? (
        <div className="no-results">
          <h2>No properties found 😕</h2>

          <p>
            Try changing your location or
            removing some filters.
          </p>

          <button onClick={clearFilters}>
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="property-grid">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default Listings;