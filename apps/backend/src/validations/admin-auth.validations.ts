import { body } from "express-validator";
import EstablishmentAdmin from "../models/EstablishmentAdmin.model";
import Establishment from "../models/Establishment.model";

export const registerAdminValidation = [
  body("email")
    .isEmail()
    .withMessage("Valid email is required")
    .normalizeEmail()
    .custom(async (email) => {
      const existingAdmin = await EstablishmentAdmin.findByEmail(email);
      if (existingAdmin) {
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

  body("establishmentId")
    .isMongoId()
    .withMessage("Valid establishment ID is required")
    .custom(async (establishmentId) => {
      const establishment = await Establishment.findById(establishmentId);
      if (!establishment) {
        throw new Error("Establishment not found");
      }
      return true;
    }),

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

  body("profile.position")
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Position must be between 2 and 100 characters"),

  body("permissions")
    .optional()
    .isArray()
    .withMessage("Permissions must be an array")
    .custom((permissions) => {
      const validPermissions = [
        "read",
        "write",
        "admin",
        "analytics",
        "reservations",
        "menu",
      ];
      const invalidPermissions = permissions.filter(
        (p: string) => !validPermissions.includes(p),
      );
      if (invalidPermissions.length > 0) {
        throw new Error(
          `Invalid permissions: ${invalidPermissions.join(", ")}`,
        );
      }
      return true;
    }),
];

export const loginAdminValidation = [
  body("email")
    .isEmail()
    .withMessage("Valid email is required")
    .normalizeEmail(),

  body("password").notEmpty().withMessage("Password is required"),
];
