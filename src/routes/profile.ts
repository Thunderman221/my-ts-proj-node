import express from "express";
import {
  getProfile,
  updateProfile,
  deleteProfile,
  changePassword,
} from "../controllers/profileController";
import { authMiddleware } from "../middleware/authMiddleware";
import { upload } from "../middleware/uploadMiddleware";

const router = express.Router();

// Отримання профілю
router.get("/", authMiddleware, getProfile);

// Оновлення профілю
router.patch(
  "/profile",
  authMiddleware,
  upload.single("userAvatar"),
  updateProfile,
);

// Зміна пароля
router.patch("/change-password", authMiddleware, changePassword);

// Видалення облікового запису
router.delete("/", authMiddleware, deleteProfile);

export default router;
