import express from "express";

import { registerUser, loginUser, getProfile, becomeHost, } from "../Controllers/userController.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get(
  "/profile",
  protect,
  getProfile
);

router.post(
  "/become-host",
  protect,
  becomeHost
);

export default router;