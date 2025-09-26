import { Request, Response, NextFunction } from "express";
import { IUser } from "@a_donde_vamos/shared-types";
import { verifyToken } from "../utils/jwt.utils";
import User from "../models/User.model";

export interface AuthRequest extends Request {
  user?: IUser;
  userId?: string;
}

export const authenticateToken = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    const token =
      authHeader && authHeader.startsWith("Bearer ")
        ? authHeader.substring(7)
        : null;

    if (!token) {
      res.status(401).json({
        error: "Access token required",
        code: "MISSING_TOKEN",
        statusCode: 401,
      });
      return;
    }

    const { userId } = verifyToken(token);
    const user = await User.findById(userId).select("+password");

    if (!user) {
      res.status(401).json({
        error: "User not found",
        code: "USER_NOT_FOUND",
        statusCode: 401,
      });
      return;
    }

    if (user.status !== "active") {
      res.status(401).json({
        error: "User account is not active",
        code: "INACTIVE_USER",
        statusCode: 401,
      });
      return;
    }

    const userWithoutPassword = await User.findById(userId);
    req.user = userWithoutPassword!;
    req.userId = userId;

    next();
  } catch (error) {
    let errorMessage = "Invalid token";
    let errorCode = "INVALID_TOKEN";

    if (error instanceof Error) {
      if (error.message === "Token expired") {
        errorMessage = "Token expired";
        errorCode = "TOKEN_EXPIRED";
      } else if (error.message === "Invalid token") {
        errorMessage = "Invalid token";
        errorCode = "INVALID_TOKEN";
      }
    }

    res.status(401).json({
      error: errorMessage,
      code: errorCode,
      statusCode: 401,
    });
  }
};

export const optionalAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    const token =
      authHeader && authHeader.startsWith("Bearer ")
        ? authHeader.substring(7)
        : null;

    if (!token) {
      next();
      return;
    }

    const { userId } = verifyToken(token);
    const user = await User.findById(userId);

    if (user && user.status === "active") {
      req.user = user;
      req.userId = userId;
    }

    next();
  } catch (error) {
    next();
  }
};
