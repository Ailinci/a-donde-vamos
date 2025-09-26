import { Router } from "express";
import authRoutes from "./auth.routes";
import establishmentRoutes from "./establishment.routes";
import adminAuthRoutes from "./admin-auth.routes";

const router: Router = Router();

router.get("/", (req, res) => {
  res.json({
    message: "ADondeVamos API is running!",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

// Route modules
router.use("/auth", authRoutes);
router.use("/admin/auth", adminAuthRoutes);
router.use("/establishments", establishmentRoutes);
// router.use('/users', userRoutes);
// router.use('/reservations', reservationRoutes);
// router.use('/reviews', reviewRoutes);
// router.use('/groups', groupRoutes);
// router.use('/notifications', notificationRoutes);

export default router;
