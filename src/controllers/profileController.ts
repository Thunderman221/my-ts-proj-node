import type { Response } from "express";
import bcrypt from "bcryptjs";
import { Prisma } from "@prisma/client";
import prisma from "../prisma";
import type { AuthRequest } from "../middleware/authMiddleware";

// (GET)
export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: { id: true, email: true, name: true, userAvatar: true },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json(user);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to fetch profile" });
  }
};

// (PATCH) Оновлення профілю
export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const { name } = req.body;
    let userAvatar: string | undefined;

    if (req.file) {
      userAvatar = `/uploads/avatars/${req.file.filename}`;
    } else if (typeof req.body.userAvatar === "string") {
      userAvatar = req.body.userAvatar;
    }

    const dataToUpdate: Prisma.UserUpdateInput = {};

    if (typeof name === "string" && name.trim()) {
      dataToUpdate.name = name.trim();
    }

    if (userAvatar) {
      dataToUpdate.userAvatar = userAvatar;
    }

    if (Object.keys(dataToUpdate).length === 0) {
      return res.status(400).json({ message: "Nothing to update" });
    }

    const user = await prisma.user.update({
      where: { id: req.userId },
      data: dataToUpdate,
      select: { id: true, email: true, name: true, userAvatar: true },
    });

    return res.json({ message: "Profile updated", user });
  } catch (err) {
    console.error("Update profile error:", err);
    return res.status(500).json({ message: "Failed to update profile" });
  }
};

// (PATCH) Зміна пароля
export const changePassword = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const { currentPassword, newPassword } = req.body;

    if (
      typeof currentPassword !== "string" ||
      typeof newPassword !== "string" ||
      !currentPassword ||
      !newPassword
    ) {
      return res.status(400).json({
        message: "Current password and new password are required",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        message: "New password must contain at least 6 characters",
      });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: { id: true, password: true },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isCurrentPasswordValid = await bcrypt.compare(
      currentPassword,
      user.password,
    );

    if (!isCurrentPasswordValid) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
      where: { id: req.userId },
      data: { password: hashedPassword },
    });

    return res.json({ message: "Password changed successfully" });
  } catch (err) {
    console.error("Change password error:", err);
    return res.status(500).json({ message: "Failed to change password" });
  }
};

// (DELETE)
export const deleteProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await prisma.user.delete({ where: { id: req.userId } });

    return res.json({ message: "Account deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to delete account" });
  }
};
