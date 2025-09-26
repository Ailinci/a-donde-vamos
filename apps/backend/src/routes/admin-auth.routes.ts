import { Router } from "express";
import {
  registerAdmin,
  loginAdmin,
  getCurrentAdmin,
  refreshAdminToken,
} from "../controllers/admin-auth.controller";
import {
  registerAdminValidation,
  loginAdminValidation,
} from "../validations/admin-auth.validations";
import { authenticateAdmin } from "../middleware/admin-auth.middleware";

const router: Router = Router();

router.post("/register", registerAdminValidation, registerAdmin);

router.post("/login", loginAdminValidation, loginAdmin);

router.get("/me", authenticateAdmin, getCurrentAdmin);

router.post("/refresh", authenticateAdmin, refreshAdminToken);

export default router;
