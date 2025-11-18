import express from "express";
import {
  getProfile,
  updateProfile,
  deleteProfile,
} from "../controllers/profileController";
import { authMiddleware } from "../middleware/authMiddleware";
import { upload } from "../middleware/uploadMiddleware";
const router = express.Router();

// (GET)
router.get("/", authMiddleware, getProfile);

// (PATCH)
router.patch(
  "/profile",
  authMiddleware,
  upload.single("userAvatar"), // key for form-data
  updateProfile
);

//(DELETE)
router.delete("/", authMiddleware, deleteProfile);

export default router;
