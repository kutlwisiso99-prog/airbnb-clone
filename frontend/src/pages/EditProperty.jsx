import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/Api.js";

function EditProperty() {
  const { id } = useParams();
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

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load the existing property
  useEffect(() => {
    async function loadProperty() {
      try {
        const response = await api.get(
          `/accommodations/${id}`
        );

        const property = response.data;

        setFormData({
          title: property.title || "",
          description: property.description || "",
          country: property.country || "",
          city: property.city || "",
          address: property.address || "",
          propertyType: property.propertyType || "",
          pricePerNight: property.pricePerNight || "",
          bedrooms: property.bedrooms || "",
          bathrooms: property.bathrooms || "",
          maxGuests: property.maxGuests || "",
        });
      } catch (error) {
        console.error(
          "Failed to load property:",
          error
        );

        alert("Unable to load property.");
      } finally {
        setLoading(false);
      }
    }

    loadProperty();
  }, [id]);

  // Update form values
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // Submit changes
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setSaving(true);

      await api.put(
        `/accommodations/${id}`,
        formData
      );

      alert("Property updated successfully!");

      navigate("/host");
    } catch (error) {
      console.error(
        "Failed to update property:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Failed to update property."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div style={styles.page}>
        <h2>Loading property...</h2>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <h1 style={styles.heading}>
          Edit Property
        </h1>

        <p style={styles.subtitle}>
          Update your property information below.
        </p>

        <form onSubmit={handleSubmit}>

          {/* TITLE */}

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Property Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. CBD Apartment"
              required
              style={styles.input}
            />
          </div>

          {/* DESCRIPTION */}

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your property..."
              required
              rows="5"
              style={styles.textarea}
            />
          </div>

          {/* COUNTRY */}

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Country
            </label>

            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              placeholder="South Africa"
              required
              style={styles.input}
            />
          </div>

          {/* CITY */}

          <div style={styles.formGroup}>
            <label style={styles.label}>
              City
            </label>

            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Cape Town"
              required
              style={styles.input}
            />
          </div>

          {/* ADDRESS */}

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Address
            </label>

            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="1234 Plein Street"
              required
              style={styles.input}
            />
          </div>

          {/* PROPERTY TYPE */}

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Property Type
            </label>

            <select
              name="propertyType"
              value={formData.propertyType}
              onChange={handleChange}
              required
              style={styles.input}
            >
              <option value="">
                Select property type
              </option>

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

          {/* PRICE */}

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Price Per Night (R)
            </label>

            <input
              type="number"
              name="pricePerNight"
              value={formData.pricePerNight}
              onChange={handleChange}
              min="0"
              required
              style={styles.input}
            />
          </div>

          {/* BEDROOMS */}

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Bedrooms
            </label>

            <input
              type="number"
              name="bedrooms"
              value={formData.bedrooms}
              onChange={handleChange}
              min="1"
              required
              style={styles.input}
            />
          </div>

          {/* BATHROOMS */}

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Bathrooms
            </label>

            <input
              type="number"
              name="bathrooms"
              value={formData.bathrooms}
              onChange={handleChange}
              min="1"
              required
              style={styles.input}
            />
          </div>

          {/* GUESTS */}

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Maximum Guests
            </label>

            <input
              type="number"
              name="maxGuests"
              value={formData.maxGuests}
              onChange={handleChange}
              min="1"
              required
              style={styles.input}
            />
          </div>

          {/* BUTTONS */}

          <div style={styles.buttons}>

            <button
              type="button"
              onClick={() => navigate("/host")}
              style={styles.cancelButton}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              style={styles.saveButton}
            >
              {saving
                ? "Saving..."
                : "Save Changes"}
            </button>

          </div>

        </form>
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
    maxWidth: "700px",
    margin: "0 auto",
    background: "#ffffff",
    padding: "35px",
    borderRadius: "16px",
    boxShadow:
      "0 5px 20px rgba(0, 0, 0, 0.08)",
  },

  heading: {
    marginBottom: "8px",
    fontSize: "32px",
  },

  subtitle: {
    color: "#666",
    marginBottom: "30px",
  },

  formGroup: {
    marginBottom: "20px",
  },

  label: {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
  },

  input: {
    width: "100%",
    padding: "13px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontSize: "15px",
    boxSizing: "border-box",
  },

  textarea: {
    width: "100%",
    padding: "13px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontSize: "15px",
    resize: "vertical",
    boxSizing: "border-box",
    fontFamily: "inherit",
  },

  buttons: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    marginTop: "30px",
  },

  cancelButton: {
    padding: "13px 22px",
    border: "1px solid #ddd",
    background: "#fff",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
  },

  saveButton: {
    padding: "13px 22px",
    border: "none",
    background: "#ff385c",
    color: "#fff",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "600",
  },
};

export default EditProperty;