import { Request, Response } from "express";
import Category from "@/models/category/categoryModel"

export const createCategory = async (req: Request, res: Response) => {
  try {
    const { name, description } = req.body;

    const category = new Category({ name, description });
    await category.save();

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: category,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error creating category",
      data: null,
      error: error.message,
    });
  }
};


export const getCategories = async (req: Request, res: Response) => {
  try {
    const categories = await Category.find();

    res.json({
      success: true,
      message: "Categories fetched successfully",
      data: categories,  
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error fetching categories",
      data: [],          
      error: error.message,
    });
  }
};


export const getCategoryById = async (req: Request, res: Response) => {
  try {
    const category = await Category.findOne({ categoryId: req.params.id });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
        data: null,
      });
    }

    res.json({
      success: true,
      message: "Category fetched successfully",
      data: category,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error fetching category",
      data: null,
      error: error.message,
    });
  }
};

export const deleteCategory = async (req: Request, res: Response) => {
  try {
    const { categoryId } = req.params;

    const deletedCategory = await Category.findOneAndDelete({ categoryId });

    if (!deletedCategory) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "Category deleted successfully",
      data: deletedCategory,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error deleting category",
      data: null,
      error: error.message,
    });
  }
};