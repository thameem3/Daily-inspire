import { Router } from "express";
import { getProfile, updateProfile } from "@/controllers/users/profileController";
import { authenticate } from "@/middleware/authmiddleware";

const router = Router();


router.get("/me", authenticate, getProfile);
router.put("/me", authenticate, updateProfile);

export default router;
