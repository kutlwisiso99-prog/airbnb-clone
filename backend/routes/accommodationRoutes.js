import express from "express";

import {
  createAccommodation,
  getAccommodations,
  getAccommodation,
  getMyAccommodations,
  updateAccommodation,
  deleteAccommodation,
} from "../Controllers/accommodationController.js";

import { protect } from "../middleware/auth.js";

import upload from "../middleware/upload.js";

const router = express.Router();


// Get all accommodations
router.get(
  "/",
  getAccommodations
);


// Get properties belonging to
// the logged-in host
router.get(
  "/my-properties",
  protect,
  getMyAccommodations
);


// Get one accommodation
router.get(
  "/:id",
  getAccommodation
);


// Create accommodation
router.post(
  "/",
  (req, res, next) => {
    console.log("✅ Route reached");
    next();
  },
  protect,
  upload.array("images", 10),
  (req, res, next) => {
    console.log(
      "BODY AFTER MULTER:",
      req.body
    );

    console.log(
      "FILES AFTER MULTER:",
      req.files
    );

    next();
  },
  createAccommodation
);


// Update accommodation
router.put(
  "/:id",
  protect,
  updateAccommodation
);


// Delete accommodation
router.delete(
  "/:id",
  protect,
  deleteAccommodation
);

export default router;getMyAccommodations