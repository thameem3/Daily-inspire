import express from "express";
import { authenticate } from "@/middleware/authmiddleware";
import {
  saveInspiration,
  likeInspiration,
  getUserInspirations,
  deleteInspiration
} from "@/controllers/myinspiration/myInspirationController";

const router = express.Router();

router.post("/save", authenticate, saveInspiration);
router.put("/like", authenticate, likeInspiration);
router.get("/", authenticate, getUserInspirations);

router.post("/like/:id",authenticate, likeInspiration);
router.delete("/delete", authenticate, deleteInspiration);

export default router;
