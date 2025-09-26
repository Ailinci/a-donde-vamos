import { Request, Response, NextFunction } from "express";
import { IEstablishmentAdmin } from "@a_donde_vamos/shared-types";
import { verifyAdminToken } from "../utils/jwt.utils";
import EstablishmentAdmin from "../models/EstablishmentAdmin.model";

export interface AdminAuthRequest extends Request {
  admin?: IEstablishmentAdmin;
  adminId?: string;
  establishmentId?: string;
}

export const authenticateAdmin = async (
  req: AdminAuthRequest,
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

    const { adminId, establishmentId } = verifyAdminToken(token);
    const admin =
      await EstablishmentAdmin.findById(adminId).select("+password");

    if (!admin) {
      res.status(401).json({
        error: "Admin not found",
        code: "ADMIN_NOT_FOUND",
        statusCode: 401,
      });
      return;
    }

    if (admin.status !== "active") {
      res.status(401).json({
        error: "Admin account is not active",
        code: "INACTIVE_ADMIN",
        statusCode: 401,
      });
      return;
    }

    if (admin.establishmentId.toString() !== establishmentId) {
      res.status(401).json({
        error: "Invalid establishment access",
        code: "INVALID_ESTABLISHMENT",
        statusCode: 401,
      });
      return;
    }

    const adminWithoutPassword = await EstablishmentAdmin.findById(adminId);
    req.admin = adminWithoutPassword!;
    req.adminId = adminId;
    req.establishmentId = establishmentId;

    next();
  } catch (error) {
    let errorMessage = "Invalid token";
    let errorCode = "INVALID_TOKEN";

    if (error instanceof Error) {
      if (error.message === "Token expired") {
        errorMessage = "Token expired";
        errorCode = "TOKEN_EXPIRED";
      } else if (error.message === "Invalid admin token payload") {
        errorMessage = "Invalid admin token";
        errorCode = "INVALID_ADMIN_TOKEN";
      }
    }

    res.status(401).json({
      error: errorMessage,
      code: errorCode,
      statusCode: 401,
    });
  }
};
