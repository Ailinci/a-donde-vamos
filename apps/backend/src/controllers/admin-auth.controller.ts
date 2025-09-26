import { Request, Response } from "express";
import { validationResult } from "express-validator";
import { EntityStatus } from "@a_donde_vamos/shared-types";
import EstablishmentAdmin from "../models/EstablishmentAdmin.model";
import Establishment from "../models/Establishment.model";
import { generateAdminToken } from "../utils/jwt.utils";
import { AdminAuthRequest } from "../middleware/admin-auth.middleware";
import { asyncHandler } from "../middleware/error.middleware";

export const registerAdmin = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        data: null,
        message: "Validation failed",
        errors: errors.array(),
      });
      return;
    }

    const { email, password, profile, establishmentId, permissions } = req.body;

    const establishment = await Establishment.findById(establishmentId);
    if (!establishment) {
      res.status(400).json({
        success: false,
        data: null,
        message: "Establishment not found",
      });
      return;
    }

    const existingAdmin = await EstablishmentAdmin.findByEmail(email);
    if (existingAdmin) {
      res.status(400).json({
        success: false,
        data: null,
        message: "Email already registered",
      });
      return;
    }

    const admin = new EstablishmentAdmin({
      email,
      password,
      profile,
      establishmentId,
      permissions: permissions || ["read", "write"],
      status: EntityStatus.ACTIVE,
    });

    await admin.save();

    const token = generateAdminToken(admin._id.toString(), establishmentId);

    const adminResponse = await EstablishmentAdmin.findById(admin._id);

    res.status(201).json({
      success: true,
      data: {
        admin: adminResponse,
        token,
        establishment: {
          id: establishment._id,
          name: establishment.businessInfo.name,
        },
      },
      message: "Admin registered successfully",
    });
  },
);

export const loginAdmin = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        data: null,
        message: "Validation failed",
        errors: errors.array(),
      });
      return;
    }

    const { email, password } = req.body;

    const admin = await EstablishmentAdmin.findOne({ email }).select(
      "+password",
    );
    if (!admin) {
      res.status(401).json({
        success: false,
        data: null,
        message: "Invalid email or password",
      });
      return;
    }

    if (admin.status !== EntityStatus.ACTIVE) {
      res.status(401).json({
        success: false,
        data: null,
        message: "Admin account is not active",
      });
      return;
    }

    const isPasswordValid = await admin.comparePassword(password);
    if (!isPasswordValid) {
      res.status(401).json({
        success: false,
        data: null,
        message: "Invalid email or password",
      });
      return;
    }

    const establishment = await Establishment.findById(admin.establishmentId);
    if (!establishment) {
      res.status(401).json({
        success: false,
        data: null,
        message: "Associated establishment not found",
      });
      return;
    }

    const token = generateAdminToken(
      admin._id.toString(),
      admin.establishmentId.toString(),
    );

    const adminResponse = await EstablishmentAdmin.findById(admin._id);

    res.status(200).json({
      success: true,
      data: {
        admin: adminResponse,
        token,
        establishment: {
          id: establishment._id,
          name: establishment.businessInfo.name,
        },
      },
      message: "Login successful",
    });
  },
);

export const getCurrentAdmin = asyncHandler(
  async (req: AdminAuthRequest, res: Response): Promise<void> => {
    if (!req.admin || !req.establishmentId) {
      res.status(401).json({
        success: false,
        data: null,
        message: "Admin not authenticated",
      });
      return;
    }

    const establishment = await Establishment.findById(req.establishmentId);

    res.status(200).json({
      success: true,
      data: {
        admin: req.admin,
        establishment: establishment
          ? {
              id: establishment._id,
              name: establishment.businessInfo.name,
            }
          : null,
      },
      message: "Admin profile retrieved successfully",
    });
  },
);

export const refreshAdminToken = asyncHandler(
  async (req: AdminAuthRequest, res: Response): Promise<void> => {
    if (!req.adminId || !req.establishmentId) {
      res.status(401).json({
        success: false,
        data: null,
        message: "Admin not authenticated",
      });
      return;
    }

    const admin = await EstablishmentAdmin.findById(req.adminId);
    if (!admin || admin.status !== EntityStatus.ACTIVE) {
      res.status(401).json({
        success: false,
        data: null,
        message: "Admin not found or inactive",
      });
      return;
    }

    const token = generateAdminToken(admin._id.toString(), req.establishmentId);

    res.status(200).json({
      success: true,
      data: {
        token,
      },
      message: "Token refreshed successfully",
    });
  },
);
