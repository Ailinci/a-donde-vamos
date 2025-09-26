import { Request, Response } from "express";
import { validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import { UserStatus } from "@a_donde_vamos/shared-types";
import User from "../models/User.model";
import { generateToken } from "../utils/jwt.utils";
import { AuthRequest } from "../middleware/auth.middleware";
import { asyncHandler } from "../middleware/error.middleware";

export const registerUser = asyncHandler(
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

    const { email, password, profile, preferences } = req.body;

    const user = new User({
      email,
      password,
      profile,
      preferences,
      status: UserStatus.ACTIVE,
    });

    await user.save();

    const token = generateToken(user._id.toString());

    const userResponse = await User.findById(user._id);

    res.status(201).json({
      success: true,
      data: {
        user: userResponse,
        token,
      },
      message: "User registered successfully",
    });
  },
);

export const loginUser = asyncHandler(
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

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      res.status(401).json({
        success: false,
        data: null,
        message: "Invalid email or password",
      });
      return;
    }

    if (user.status !== UserStatus.ACTIVE) {
      res.status(401).json({
        success: false,
        data: null,
        message: "Account is not active",
      });
      return;
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      res.status(401).json({
        success: false,
        data: null,
        message: "Invalid email or password",
      });
      return;
    }

    const token = generateToken(user._id.toString());

    const userResponse = await User.findById(user._id);

    res.status(200).json({
      success: true,
      data: {
        user: userResponse,
        token,
      },
      message: "Login successful",
    });
  },
);

export const getCurrentUser = asyncHandler(
  async (req: AuthRequest, res: Response): Promise<void> => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        data: null,
        message: "User not authenticated",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: {
        user: req.user,
      },
      message: "User profile retrieved successfully",
    });
  },
);

export const refreshToken = asyncHandler(
  async (req: AuthRequest, res: Response): Promise<void> => {
    if (!req.userId) {
      res.status(401).json({
        success: false,
        data: null,
        message: "User not authenticated",
      });
      return;
    }

    const user = await User.findById(req.userId);
    if (!user || user.status !== UserStatus.ACTIVE) {
      res.status(401).json({
        success: false,
        data: null,
        message: "User not found or inactive",
      });
      return;
    }

    const token = generateToken(user._id.toString());

    res.status(200).json({
      success: true,
      data: {
        token,
      },
      message: "Token refreshed successfully",
    });
  },
);
