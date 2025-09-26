import { Router } from "express";
import {
  getAllEstablishments,
  getEstablishmentById,
  searchEstablishments,
  getNearbyEstablishments,
} from "../controllers/establishment.controller";
import {
  getEstablishmentsValidation,
  getEstablishmentByIdValidation,
  searchEstablishmentsValidation,
  getNearbyEstablishmentsValidation,
} from "../validations/establishment.validations";
import { optionalAuth } from "../middleware/auth.middleware";

const router: Router = Router();

router.get(
  "/",
  optionalAuth,
  getEstablishmentsValidation,
  getAllEstablishments,
);

router.get(
  "/search",
  optionalAuth,
  searchEstablishmentsValidation,
  searchEstablishments,
);

router.get(
  "/nearby",
  optionalAuth,
  getNearbyEstablishmentsValidation,
  getNearbyEstablishments,
);

router.get(
  "/:id",
  optionalAuth,
  getEstablishmentByIdValidation,
  getEstablishmentById,
);

export default router;
