import Favorite from "../models/Favorite.js";
import Accommodation from "../models/Accommodation.js";

// ADD FAVORITE
export const addFavorite = async (req, res) => {
  try {
    const { propertyId } = req.params;

    // Check that property exists
    const property = await Accommodation.findById(
      propertyId
    );

    if (!property) {
      return res.status(404).json({
        message: "Property not found",
      });
    }

    // Check if already favorited
    const existingFavorite =
      await Favorite.findOne({
        user: req.user._id,
        property: propertyId,
      });

    if (existingFavorite) {
      return res.status(400).json({
        message: "Property is already in favorites",
      });
    }

    const favorite = await Favorite.create({
      user: req.user._id,
      property: propertyId,
    });

    res.status(201).json({
      message: "Property added to favorites",
      favorite,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to add favorite",
    });
  }
};


// GET USER FAVORITES
export const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({
      user: req.user._id,
    })
      .populate("property")
      .sort({ createdAt: -1 });

    res.status(200).json(favorites);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to get favorites",
    });
  }
};


// REMOVE FAVORITE
export const removeFavorite = async (req, res) => {
  try {
    const { propertyId } = req.params;

    const favorite = await Favorite.findOneAndDelete({
      user: req.user._id,
      property: propertyId,
    });

    if (!favorite) {
      return res.status(404).json({
        message: "Favorite not found",
      });
    }

    res.status(200).json({
      message: "Property removed from favorites",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to remove favorite",
    });
  }
};