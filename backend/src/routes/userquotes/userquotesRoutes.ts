import express from "express";
import { createQuote, getUserQuotes, getAllQuotes, updateQuote, deleteQuote,toggleShowToAll,getPublishedQuotes } from "@/controllers/userquotes/userquotesController";
import { authenticate } from "@/middleware/authmiddleware";

const router = express.Router();

router.post("/create", authenticate, createQuote);

router.get("/my", authenticate, getUserQuotes);

router.get("/all", authenticate, getAllQuotes);

router.put("/:id", authenticate, updateQuote);

router.delete("/:id", authenticate, deleteQuote);

router.put("/show/:id", authenticate, toggleShowToAll);

router.get("/published", authenticate, getPublishedQuotes);
export default router;
