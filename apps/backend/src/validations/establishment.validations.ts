import { query, param } from "express-validator";
import mongoose from "mongoose";

export const getEstablishmentsValidation = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer")
    .toInt(),

  query("limit")
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage("Limit must be between 1 and 50")
    .toInt(),

  query("cuisineType")
    .optional()
    .customSanitizer((value) => {
      if (typeof value === "string") {
        return value.split(",").map((cuisine) => cuisine.trim().toLowerCase());
      }
      if (Array.isArray(value)) {
        return value.map((cuisine) =>
          typeof cuisine === "string" ? cuisine.toLowerCase() : cuisine,
        );
      }
      return value;
    }),

  query("priceRange")
    .optional()
    .customSanitizer((value) => {
      if (typeof value === "string") {
        return value.split(",").map((price) => parseInt(price.trim()));
      }
      if (Array.isArray(value)) {
        return value.map((price) => parseInt(price));
      }
      return value;
    })
    .custom((value) => {
      if (Array.isArray(value)) {
        const validPrices = value.every(
          (price) => Number.isInteger(price) && price >= 1 && price <= 4,
        );
        if (!validPrices) {
          throw new Error("Price range values must be between 1 and 4");
        }
      }
      return true;
    }),

  query("sortBy")
    .optional()
    .isIn(["rating", "distance", "name", "priceRange"])
    .withMessage("Sort by must be one of: rating, distance, name, priceRange"),

  query("sortOrder")
    .optional()
    .isIn(["asc", "desc"])
    .withMessage("Sort order must be asc or desc"),
];

export const getEstablishmentByIdValidation = [
  param("id")
    .isMongoId()
    .withMessage("Invalid establishment ID")
    .custom((value) => {
      if (!mongoose.Types.ObjectId.isValid(value)) {
        throw new Error("Invalid establishment ID format");
      }
      return true;
    }),
];

export const searchEstablishmentsValidation = [
  query("q")
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage("Search query must be between 1 and 100 characters")
    .escape(),

  query("location")
    .optional()
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage("Location must be between 1 and 200 characters"),

  query("radius")
    .optional()
    .isFloat({ min: 0.1, max: 50 })
    .withMessage("Radius must be between 0.1 and 50 km")
    .toFloat(),

  ...getEstablishmentsValidation,
];

export const getNearbyEstablishmentsValidation = [
  query("latitude")
    .notEmpty()
    .withMessage("Latitude is required")
    .isFloat({ min: -90, max: 90 })
    .withMessage("Latitude must be between -90 and 90")
    .toFloat(),

  query("longitude")
    .notEmpty()
    .withMessage("Longitude is required")
    .isFloat({ min: -180, max: 180 })
    .withMessage("Longitude must be between -180 and 180")
    .toFloat(),

  query("radius")
    .optional()
    .isFloat({ min: 0.1, max: 50 })
    .withMessage("Radius must be between 0.1 and 50 km")
    .toFloat(),

  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer")
    .toInt(),

  query("limit")
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage("Limit must be between 1 and 50")
    .toInt(),
];
