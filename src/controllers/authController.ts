import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt, { Secret } from "jsonwebtoken";
import prisma from "../prisma";

// Secret and token expiration
const JWT_SECRET: Secret = process.env.JWT_SECRET || "supersecret";
const TOKEN_EXPIRATION = "7d"; // token expires 7 days

// Interface for token`s payload
interface JwtPayload {
  userId: number;
}

// Extends Request to incluse userId
interface AuthenticatedRequest<T = any> extends Request<any, any, T> {
  userId?: number;
}

// Register
export const register = async (
  req: Request<{}, {}, { email: string; password: string; name: string }>,
  res: Response
) => {
  try {
    const { email, password, name } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, password: hashedPassword, name },
    });

    // create JWT token
    const payload: JwtPayload = { userId: user.id };
    const token = jwt.sign(payload, JWT_SECRET, {
      expiresIn: TOKEN_EXPIRATION,
    });

    return res.status(201).json({
      message: "Registered successfully",
      token,
      user: { id: user.id, email: user.email, name: user.name },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Registration failed" });
  }
};

// Login
export const login = async (
  req: Request<{}, {}, { email: string; password: string }>,
  res: Response
) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: "Invalid credentials" });

    // create JWT token
    const payload: JwtPayload = { userId: user.id };
    const token = jwt.sign(payload, JWT_SECRET, {
      expiresIn: TOKEN_EXPIRATION,
    });

    res.json({
      message: "Login successful",
      token,
      user: { id: user.id, email: user.email, name: user.name },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login failed" });
  }
};

// Recieve a profile (through userId from middleware)
export const getProfile = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.userId) return res.status(401).json({ message: "Not authorized" });

    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: { id: true, email: true, name: true },
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

// 📘 Logout (delete the token from client)
export const logout = (req: Request, res: Response) => {
  res.json({ message: "Logged out successfully" });
};
