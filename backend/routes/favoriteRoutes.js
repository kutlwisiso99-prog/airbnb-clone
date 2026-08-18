import express from "express";

import {
  addFavorite,
  getFavorites,
  removeFavorite,
} from "../Controllers/favoriteController.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();

// Get logged-in user's favorites
router.get("/", protect, getFavorites);

// Add property to favorites
router.post("/:propertyId", protect, addFavorite);

// Remove property from favorites
router.delete(
  "/:propertyId",
  protect,
  removeFavorite
);

export default router;