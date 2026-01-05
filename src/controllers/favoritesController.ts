import { Response } from "express";
import prisma from "../prisma";
import { AuthRequest } from "../middleware/authMiddleware";

// GET /favorites
export const getFavorites = async (req: AuthRequest, res: Response) => {
  if (!req.userId) return res.status(401).json({ message: "Unauthorized" });

  const favorites = await prisma.favorite.findMany({
    where: { userId: req.userId },
    orderBy: { createdAt: "desc" },
  });

  res.json(favorites);
};

// POST /favorites
export const addFavorite = async (req: AuthRequest, res: Response) => {
  if (!req.userId) return res.status(401).json({ message: "Unauthorized" });

  const { movieId, title, poster } = req.body;

  const favorite = await prisma.favorite.create({
    data: {
      userId: req.userId,
      movieId,
      title,
      poster,
    },
  });

  res.status(201).json(favorite);
};

// DELETE /favorites/:movieId
export const removeFavorite = async (req: AuthRequest, res: Response) => {
  if (!req.userId) return res.status(401).json({ message: "Unauthorized" });

  const movieId = Number(req.params.movieId);

  await prisma.favorite.delete({
    where: {
      userId_movieId: {
        userId: req.userId,
        movieId,
      },
    },
  });

  res.json({ success: true });
};
