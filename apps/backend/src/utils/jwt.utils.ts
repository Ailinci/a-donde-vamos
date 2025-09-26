import jwt from "jsonwebtoken";
import { config } from "../config/environment";

export const generateToken = (userId: string): string => {
  const secret = config.JWT_SECRET as jwt.Secret;
  const options: jwt.SignOptions = {
    expiresIn: config.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  };

  return jwt.sign({ userId, type: "user" }, secret, options);
};

export const generateAdminToken = (
  adminId: string,
  establishmentId: string,
): string => {
  const secret = config.JWT_SECRET as jwt.Secret;
  const options: jwt.SignOptions = {
    expiresIn: config.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  };

  return jwt.sign({ adminId, type: "admin", establishmentId }, secret, options);
};

export const verifyToken = (token: string): { userId: string } => {
  try {
    const secret = config.JWT_SECRET as jwt.Secret;
    const decoded = jwt.verify(token, secret) as jwt.JwtPayload;

    if (!decoded.userId || typeof decoded.userId !== "string") {
      throw new Error("Invalid token payload");
    }

    return { userId: decoded.userId };
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new Error("Token expired");
    } else if (error instanceof jwt.JsonWebTokenError) {
      throw new Error("Invalid token");
    } else {
      throw new Error("Token verification failed");
    }
  }
};

export const verifyAdminToken = (
  token: string,
): { adminId: string; establishmentId: string } => {
  try {
    const secret = config.JWT_SECRET as jwt.Secret;
    const decoded = jwt.verify(token, secret) as jwt.JwtPayload;

    if (
      !decoded.adminId ||
      typeof decoded.adminId !== "string" ||
      !decoded.establishmentId ||
      typeof decoded.establishmentId !== "string" ||
      decoded.type !== "admin"
    ) {
      throw new Error("Invalid admin token payload");
    }

    return {
      adminId: decoded.adminId,
      establishmentId: decoded.establishmentId,
    };
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new Error("Token expired");
    } else if (error instanceof jwt.JsonWebTokenError) {
      throw new Error("Invalid token");
    } else {
      throw new Error("Token verification failed");
    }
  }
};
