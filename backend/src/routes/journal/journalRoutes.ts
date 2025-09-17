import express from "express";
import {
  createJournal,
  getMyJournals,
  updateJournal,
  deleteJournal,
} from "@/controllers/journal/journalController";
import { authenticate } from "@/middleware/authmiddleware";

const router = express.Router();

router.post("/", authenticate, createJournal);
router.get("/", authenticate, getMyJournals);
router.put("/:id", authenticate, updateJournal);
router.delete("/:id", authenticate, deleteJournal);

export default router;
