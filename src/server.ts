import express from "express";
import "dotenv/config";
import process from "process";
import { db } from "./db.js";
import { authRouter } from "./routes/auth.js";
import { authenticateToken } from "./middleware/auth.js";
import { articlesRouter } from "./routes/articles.js";

const app = express();

app.use(express.json());
app.use("/auth", authRouter);

const PORT = Number(process.env.PORT) || 3000;

app.get("/", (_req, res) => {
  res.json({
    message: "News API is running!",
  });
});

app.get("/protected", authenticateToken, (_req, res) => {
  res.status(200).json({
    message: "Access granted to protected route.",
  });
});

app.use("/articles", articlesRouter);

async function testDatabaseConnection(): Promise<void> {
  try {
    const connection = await db.getConnection();

    console.log("Database connection successful!");

    connection.release();
  } catch (error) {
    console.error("Database connection failed:", error);
  }
}

testDatabaseConnection();

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
