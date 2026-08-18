import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/Api";

function AddProperty() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    country: "",
    city: "",
    address: "",
    propertyType: "",
    pricePerNight: "",
    bedrooms: "",
    bathrooms: "",
    maxGuests: "",
  });

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleImages(e) {
    setImages(e.target.files);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);

    try {
      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      for (let i = 0; i < images.length; i++) {
        data.append("images", images[i]);
      }

      await api.post("/accommodations", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Property added successfully!");

      navigate("/host");
    } catch (error) {
      console.error(error);
      alert("Failed to add property.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        background: "#fff",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>🏡 </h1>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          required
        />

        <br />
       <div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginBottom: "20px",
  }}
>
  <input
    name="country"
    placeholder="Country"
    value={formData.country}
    onChange={handleChange}
    required
  />

  <input
    name="city"
    placeholder="City"
    value={formData.city}
    onChange={handleChange}
    required
  />
</div>
        <br />

        <input
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <br />
        <br />

       <div style={{ marginBottom: "20px" }}>
  <label
    style={{
      display: "block",
      marginBottom: "8px",
      fontWeight: "bold",
    }}
  >
    Property Type
  </label>

  <select
    name="propertyType"
    value={formData.propertyType}
    onChange={handleChange}
    required
    style={{
      width: "100%",
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #ddd",
      fontSize: "16px",
      background: "#fff",
    }}
  >
    <option value="">Select Property Type</option>

    <option value="Apartment">🏢 Apartment</option>

    <option value="House">🏡 House</option>

    <option value="Villa">🏖 Villa</option>

    <option value="Cabin">🌲 Cabin</option>

    <option value="Cottage">🏠 Cottage</option>

    <option value="Loft">🏙 Loft</option>

    <option value="Studio">🛏 Studio</option>

    <option value="Guest House">🏘 Guest House</option>

    <option value="Hotel">🏨 Hotel</option>

    <option value="Farm Stay">🚜 Farm Stay</option>

    <option value="Treehouse">🌳 Treehouse</option>

    <option value="Tiny Home">📦 Tiny Home</option>

    <option value="Beach House">🏝 Beach House</option>

    <option value="Luxury Home">💎 Luxury Home</option>
  </select>
</div>

        <br />
        <br />

        <input
          type="number"
          name="pricePerNight"
          placeholder="Price Per Night"
          value={formData.pricePerNight}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <input
          type="number"
          name="bedrooms"
          placeholder="Bedrooms"
          value={formData.bedrooms}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <input
          type="number"
          name="bathrooms"
          placeholder="Bathrooms"
          value={formData.bathrooms}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <input
          type="number"
          name="maxGuests"
          placeholder="Maximum Guests"
          value={formData.maxGuests}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>
          <strong>Upload Images</strong>
        </label>

        <br />
        <br />

        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImages}
        />

        <br />
        <br />

        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#ff385c",
            color: "white",
            border: "none",
            padding: "14px 25px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          {loading ? "Saving..." : "Add Property"}
        </button>
      </form>
    </div>
  );
}

export default AddProperty;