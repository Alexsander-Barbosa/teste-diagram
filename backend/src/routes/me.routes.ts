import { Router, Response } from "express";
import { requireAuth } from "../middlewares/auth.middleware";

const router = Router();

router.get("/me", requireAuth, (req: any, res: Response) => {
  return res.status(200).json({
    auth: req.auth,
  });
});

export default router;