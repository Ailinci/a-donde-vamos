import { Request, Response } from "express";
import { validationResult } from "express-validator";
import { EntityStatus } from "@a_donde_vamos/shared-types";
import Establishment from "../models/Establishment.model";
import { AuthRequest } from "../middleware/auth.middleware";
import { asyncHandler } from "../middleware/error.middleware";

interface PaginationQuery {
  page?: number;
  limit?: number;
  sortBy?: string;
}

interface EstablishmentFilters {
  cuisineType?: string[];
  priceRange?: number[];
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export const getAllEstablishments = asyncHandler(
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

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    const filters: any = { status: EntityStatus.ACTIVE };

    if (req.query.cuisineType) {
      const cuisineTypes = Array.isArray(req.query.cuisineType)
        ? req.query.cuisineType
        : req.query.cuisineType.toString().split(",");
      filters.cuisineType = { $in: cuisineTypes };
    }

    if (req.query.priceRange) {
      const priceRanges = Array.isArray(req.query.priceRange)
        ? req.query.priceRange.map((p) => parseInt(p.toString()))
        : req.query.priceRange
            .toString()
            .split(",")
            .map((p) => parseInt(p));
      filters.priceRange = { $in: priceRanges };
    }

    const sortBy = (req.query.sortBy as string) || "rating";
    const sortOrder = (req.query.sortOrder as string) || "desc";

    let sortField: any = {};
    switch (sortBy) {
      case "rating":
        sortField = { "ratings.overall": sortOrder === "desc" ? -1 : 1 };
        break;
      case "name":
        sortField = { "businessInfo.name": sortOrder === "desc" ? -1 : 1 };
        break;
      case "priceRange":
        sortField = { priceRange: sortOrder === "desc" ? -1 : 1 };
        break;
      default:
        sortField = { "ratings.overall": -1 };
    }

    const establishments = await Establishment.find(filters)
      .sort(sortField)
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Establishment.countDocuments(filters);
    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      data: {
        establishments,
        pagination: {
          page,
          limit,
          total,
          totalPages,
        },
      },
    });
  },
);

export const getEstablishmentById = asyncHandler(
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

    const { id } = req.params;

    const establishment = await Establishment.findOne({
      _id: id,
      status: EntityStatus.ACTIVE,
    }).lean();

    if (!establishment) {
      res.status(404).json({
        success: false,
        data: null,
        message: "Establishment not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: {
        establishment,
      },
      message: "Establishment retrieved successfully",
    });
  },
);

export const searchEstablishments = asyncHandler(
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

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    const filters: any = { status: EntityStatus.ACTIVE };

    if (req.query.q) {
      filters.$text = { $search: req.query.q as string };
    }

    if (req.query.location) {
      filters.$or = [
        { "location.city": { $regex: req.query.location, $options: "i" } },
        { "location.state": { $regex: req.query.location, $options: "i" } },
        { "location.address": { $regex: req.query.location, $options: "i" } },
      ];
    }

    if (req.query.cuisineType) {
      const cuisineTypes = Array.isArray(req.query.cuisineType)
        ? req.query.cuisineType
        : req.query.cuisineType.toString().split(",");
      filters.cuisineType = { $in: cuisineTypes };
    }

    if (req.query.priceRange) {
      const priceRanges = Array.isArray(req.query.priceRange)
        ? req.query.priceRange.map((p) => parseInt(p.toString()))
        : req.query.priceRange
            .toString()
            .split(",")
            .map((p) => parseInt(p));
      filters.priceRange = { $in: priceRanges };
    }

    let sortField: any = { "ratings.overall": -1 };
    if (req.query.q) {
      sortField = { score: { $meta: "textScore" }, "ratings.overall": -1 };
    }

    const establishments = await Establishment.find(filters)
      .sort(sortField)
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Establishment.countDocuments(filters);
    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      data: {
        establishments,
        pagination: {
          page,
          limit,
          total,
          totalPages,
        },
      },
      message: `Found ${establishments.length} establishments`,
    });
  },
);

export const getNearbyEstablishments = asyncHandler(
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

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    const latitude = parseFloat(req.query.latitude as string);
    const longitude = parseFloat(req.query.longitude as string);
    const radius = parseFloat(req.query.radius as string) || 5; // Default 5km

    const radiusInMeters = radius * 1000;

    const establishments = await Establishment.aggregate([
      {
        $geoNear: {
          near: {
            type: "Point",
            coordinates: [longitude, latitude],
          },
          distanceField: "distance",
          maxDistance: radiusInMeters,
          spherical: true,
          query: { status: EntityStatus.ACTIVE },
        },
      },
      {
        $addFields: {
          distanceInKm: { $divide: ["$distance", 1000] },
        },
      },
      {
        $sort: { distance: 1, "ratings.overall": -1 },
      },
      {
        $skip: skip,
      },
      {
        $limit: limit,
      },
    ]);

    const total = await Establishment.countDocuments({
      status: EntityStatus.ACTIVE,
      "location.coordinates": {
        $geoWithin: {
          $centerSphere: [[longitude, latitude], radius / 6378.1],
        },
      },
    });

    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      data: {
        establishments,
        pagination: {
          page,
          limit,
          total,
          totalPages,
        },
        searchParams: {
          latitude,
          longitude,
          radius,
        },
      },
      message: `Found ${establishments.length} establishments within ${radius}km`,
    });
  },
);
