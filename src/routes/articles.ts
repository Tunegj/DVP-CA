import { Router } from "express";
import { db } from "../db.js";
import {
  authenticateToken,
  type AuthenticatedRequest,
} from "../middleware/auth.js";

export const articlesRouter = Router();

articlesRouter.get("/", async (_req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT id, title, body, category, submitted_by, created_at FROM articles",
    );

    res.status(200).json(rows);
  } catch (error: unknown) {
    console.error("Error fetching articles:", error);
    res.status(500).json({
      message: "An error occurred while fetching articles.",
    });
  }
});

articlesRouter.post("/", authenticateToken, async (req, res) => {
  const { title, body, category } = req.body ?? {};

  if (
    typeof title !== "string" ||
    typeof body !== "string" ||
    typeof category !== "string"
  ) {
    return res.status(400).json({
      message: "Title, body, and category are required.",
    });
  }

  const trimmedTitle = title.trim();
  const trimmedBody = body.trim();
  const trimmedCategory = category.trim();

  if (!trimmedTitle || !trimmedBody || !trimmedCategory) {
    return res.status(400).json({
      message: "Title, content and category are required.",
    });
  }

  if (trimmedTitle.length > 255) {
    return res.status(400).json({
      message: "Title cannot exceed 255 characters.",
    });
  }

  if (trimmedCategory.length > 100) {
    return res.status(400).json({
      message: "Category cannot exceed 100 characters.",
    });
  }

  const userId = (req as AuthenticatedRequest).user?.userId;

  if (!userId) {
    return res.status(401).json({
      message: "Authentication required.",
    });
  }

  try {
    await db.execute(
      "INSERT INTO articles (title, body, category, submitted_by) VALUES (?, ?, ?, ?)",
      [trimmedTitle, trimmedBody, trimmedCategory, userId],
    );

    res.status(201).json({
      message: "Article created successfully.",
    });
  } catch (error: unknown) {
    console.error("Error creating article:", error);

    res.status(500).json({
      message: "Internal server error.",
    });
  }
});
