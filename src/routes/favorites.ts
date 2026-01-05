import express from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import {
  getFavorites,
  addFavorite,
  removeFavorite,
} from "../controllers/favoritesController";

const router = express.Router();

router.get("/", authMiddleware, getFavorites);
router.post("/", authMiddleware, addFavorite);
router.delete("/:movieId", authMiddleware, removeFavorite);

export default router;
