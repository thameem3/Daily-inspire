import express from "express";
import {
  createInspiration,
  getInspirations,
  getInspirationById,
  updateInspiration,
  deleteInspiration,
  getInspirationsByCategory,
  getDailyInspirations
} from "@/controllers/Inspiration/inspirationController";
import { authenticate } from "@/middleware/authmiddleware";

const router = express.Router();

router.post("/", authenticate, createInspiration);
router.get("/", getInspirations);
router.get("/daily", getDailyInspirations);
router.get("/category/:categoryId", getInspirationsByCategory);
router.get("/:id", getInspirationById);
router.put("/:id", authenticate, updateInspiration);
router.delete("/:id", authenticate, deleteInspiration);

export default router;
