import { Response } from "express";
import prisma from "../prisma";
import { AuthRequest } from "../middleware/authMiddleware";

// GET /favorites
export const getFavorites = async (req: AuthRequest, res: Response) => {
  if (!req.userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const favorites = await prisma.favorite.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: "desc" },
    });

    return res.json(favorites);
  } catch {
    return res.status(500).json({
      message: "Failed to fetch favorites",
    });
  }
};

// POST /favorites
export const addFavorite = async (req: AuthRequest, res: Response) => {
  if (!req.userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const { movieId, title, poster } = req.body;

  if (
    !Number.isInteger(movieId) ||
    movieId <= 0 ||
    typeof title !== "string" ||
    !title.trim() ||
    (poster !== null && poster !== undefined && typeof poster !== "string")
  ) {
    return res.status(400).json({
      message: "Invalid movie data",
    });
  }

  try {
    const favorite = await prisma.favorite.upsert({
      where: {
        userId_movieId: {
          userId: req.userId,
          movieId,
        },
      },
      update: {
        title,
        poster: poster ?? null,
      },
      create: {
        userId: req.userId,
        movieId,
        title,
        poster: poster ?? null,
      },
    });

    return res.status(200).json(favorite);
  } catch {
    return res.status(500).json({
      message: "Failed to add favorite",
    });
  }
};

// DELETE /favorites/:movieId
export const removeFavorite = async (req: AuthRequest, res: Response) => {
  if (!req.userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const movieId = Number(req.params.movieId);

  if (!Number.isInteger(movieId) || movieId <= 0) {
    return res.status(400).json({
      message: "Invalid movie ID",
    });
  }

  try {
    await prisma.favorite.delete({
      where: {
        userId_movieId: {
          userId: req.userId,
          movieId,
        },
      },
    });

    return res.json({ success: true });
  } catch {
    return res.status(404).json({
      message: "Favorite movie not found",
    });
  }
};
