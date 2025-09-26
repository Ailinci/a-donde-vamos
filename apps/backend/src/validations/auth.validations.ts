import { body } from "express-validator";
import User from "../models/User.model";

export const registerValidation = [
  body("email")
    .isEmail()
    .withMessage("Valid email is required")
    .normalizeEmail()
    .custom(async (email) => {
      const existingUser = await User.findByEmail(email);
      if (existingUser) {
        throw new Error("Email already registered");
      }
      return true;
    }),

  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage(
      "Password must contain at least one uppercase letter, one lowercase letter, and one number",
    ),

  body("profile.firstName")
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("First name must be between 2 and 50 characters")
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
    .withMessage("First name can only contain letters and spaces"),

  body("profile.lastName")
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Last name must be between 2 and 50 characters")
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
    .withMessage("Last name can only contain letters and spaces"),

  body("profile.phoneNumber")
    .optional()
    .isMobilePhone("any")
    .withMessage("Valid phone number is required"),

  body("profile.dateOfBirth")
    .optional()
    .isISO8601()
    .withMessage("Valid date of birth is required")
    .custom((value) => {
      const birthDate = new Date(value);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      if (age < 13) {
        throw new Error("Must be at least 13 years old");
      }
      return true;
    }),

  body("preferences.cuisineTypes")
    .isArray({ min: 1 })
    .withMessage("At least one cuisine preference is required")
    .customSanitizer((value) => {
      if (Array.isArray(value)) {
        return value.map((cuisine) =>
          typeof cuisine === "string" ? cuisine.toLowerCase() : cuisine,
        );
      }
      return value;
    }),

  body("preferences.priceRange")
    .isArray({ min: 2, max: 2 })
    .withMessage("Price range must have exactly 2 values")
    .custom((value) => {
      if (!Array.isArray(value) || value.length !== 2) return false;
      const [min, max] = value;
      if (min < 1 || max > 4 || min > max) {
        throw new Error("Price range must be between 1-4 and min <= max");
      }
      return true;
    }),

  body("preferences.locationRadius")
    .isFloat({ min: 0.5, max: 100 })
    .withMessage("Location radius must be between 0.5 and 100 km"),
];

export const loginValidation = [
  body("email")
    .isEmail()
    .withMessage("Valid email is required")
    .normalizeEmail(),

  body("password").notEmpty().withMessage("Password is required"),
];
