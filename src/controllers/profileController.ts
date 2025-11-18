import { Request, Response } from "express";
import prisma from "../prisma";
import { AuthRequest } from "../middleware/authMiddleware";

// (GET)
export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.userId) return res.status(401).json({ message: "Not authorized" });

    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: { id: true, email: true, name: true, userAvatar: true },
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

// (PATCH)
export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.userId) return res.status(401).json({ message: "Not authorized" });

    const { name } = req.body;
    let userAvatar: string | undefined;

    // If file uploaded via multer
    if (req.file) {
      userAvatar = `/uploads/avatars/${req.file.filename}`;
    } else if (req.body.userAvatar) {
      userAvatar = req.body.userAvatar; // URL or base64
    }

    const dataToUpdate: any = {};
    if (name) dataToUpdate.name = name;
    if (userAvatar) dataToUpdate.userAvatar = userAvatar;

    if (Object.keys(dataToUpdate).length === 0) {
      return res.status(400).json({ message: "Nothing to update" });
    }

    const user = await prisma.user.update({
      where: { id: req.userId },
      data: dataToUpdate,
      select: { id: true, email: true, name: true, userAvatar: true },
    });

    res.json({ message: "Profile updated", user });
  } catch (err) {
    console.error("Update profile error:", err);
    res.status(500).json({ message: "Failed to update profile" });
  }
};

// (Delete)
export const deleteProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.userId) return res.status(401).json({ message: "Not authorized" });

    await prisma.user.delete({ where: { id: req.userId } });

    res.json({ message: "Account deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete account" });
  }
};
