import { db } from "../db.js";
import type { RowDataPacket } from "mysql2";
import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const authRouter = Router();

interface UserRow extends RowDataPacket {
  id: number;
  email: string;
  password_hash: string;
}

authRouter.post("/register", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required.",
    });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);

    await db.execute("INSERT INTO users (email, password_hash) VALUES (?, ?)", [
      email,
      passwordHash,
    ]);

    res.status(201).json({
      message: "User registered successfully.",
    });
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "ER_DUP_ENTRY"
    ) {
      return res.status(409).json({
        message: "Email already exists.",
      });
    }

    console.error("Error registering user:", error);

    res.status(500).json({
      message: "Internal server error.",
    });
  }
});

authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required.",
    });
  }

  try {
    const [rows] = await db.execute<UserRow[]>(
      "SELECT id, email, password_hash FROM users WHERE email = ?",
      [email],
    );

    const user = rows[0];

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const passwordMatches = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      return res.status(500).json({
        message: "JWT secret is not defined.",
      });
    }

    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
      },
      jwtSecret,
      { expiresIn: "1h" },
    );

    res.status(200).json({
      message: "Login successful.",
      token,
    });
  } catch (error: unknown) {
    console.error("Login error:", error);

    res.status(500).json({
      message: "Internal server error.",
    });
  }
});
