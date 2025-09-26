import { Router } from "express";
import {
  registerUser,
  loginUser,
  getCurrentUser,
  refreshToken,
} from "../controllers/auth.controller";
import {
  registerValidation,
  loginValidation,
} from "../validations/auth.validations";
import { authenticateToken } from "../middleware/auth.middleware";

const router: Router = Router();

router.post("/register", registerValidation, registerUser);

router.post("/login", loginValidation, loginUser);

router.get("/me", authenticateToken, getCurrentUser);

router.post("/refresh", authenticateToken, refreshToken);

export default router;
