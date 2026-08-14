import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";

interface AuthTokenPayload extends JwtPayload {
  userId: number;
  email: string;
}

export type AuthenticatedRequest = Request & {
  user?: AuthTokenPayload;
};

/**
 * Middleware function to authenticate a JWT token from the Authorization header.
 * If the token is valid, it attaches the decoded payload to the request object.
 * If the token is invalid or missing, it responds with a 401 Unauthorized status.
 * @param req - The Express request object.
 * @param res - The Express response object.
 * @param next - The next middleware function in the stack.
 */
export function authenticateToken(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    res.status(401).json({
      message: "Authorization required.",
    });
    return;
  }

  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    res.status(401).json({
      message: "Authentication required.",
    });
    return;
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    res.status(500).json({
      message: "JWT secret is not defined.",
    });
    return;
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);

    if (
      typeof decoded === "string" ||
      typeof decoded.userId !== "number" ||
      typeof decoded.email !== "string"
    ) {
      res.status(401).json({
        message: "Invalid token payload.",
      });
      return;
    }

    req.user = decoded as AuthTokenPayload;

    next();
  } catch {
    res.status(401).json({
      message: "Invalid or expired token.",
    });
  }
}
