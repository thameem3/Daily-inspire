import express from "express";
import { createCategory, getCategories, deleteCategory,getCategoryById } from "@/controllers/category/categoryController"

const router = express.Router();

router.post("/", createCategory);      
router.get("/", getCategories);        
router.delete("/:categoryId", deleteCategory); 
router.get("/:id", getCategoryById);  

export default router;
