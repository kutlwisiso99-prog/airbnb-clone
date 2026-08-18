import express from "express";

import {
  createBooking,
  getMyBookings,
  getHostBookings,
  cancelBooking,
} from "../Controllers/bookingController.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();

/*
    Guest Routes
*/

// Create a booking
router.post("/", protect, createBooking);

// Get logged-in user's bookings
router.get("/my", protect, getMyBookings);

/*
    Host Routes
*/

// Get bookings for the host's properties
router.get("/host", protect, getHostBookings);

// Cancel a booking
router.put("/:id/cancel", protect, cancelBooking);

export default router;