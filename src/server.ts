import "dotenv/config";
import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { db } from "./db.js";
import { authRouter } from "./routes/auth.js";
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

app.use("/articles", articlesRouter);

app.use((_req, res) => {
  res.status(404).json({
    message: "Route not found.",
  });
});

app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (
    error instanceof SyntaxError &&
    "status" in error &&
    error.status === 400
  ) {
    res.status(400).json({
      message: "Invalid JSON.",
    });
    return;
  }

  console.error("Unhandled error:", error);

  res.status(500).json({
    message: "Internal server error.",
  });
});

async function startServer(): Promise<void> {
  try {
    const connection = await db.getConnection();

    console.log("Database connection successful!");

    connection.release();

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error: unknown) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
}

startServer();
