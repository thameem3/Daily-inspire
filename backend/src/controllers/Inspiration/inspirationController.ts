import { Request, Response } from "express";
import Inspiration from "@/models/Inspiration/inspirationModel";

const shuffleArray = (array: any[]) => {
  return array.sort(() => Math.random() - 0.5);
};

export const createInspiration = async (req: Request, res: Response) => {
  try {
    const { title, content, mediaUrl, categoryId, authorId } = req.body;
    if (!title || !content || !categoryId || !authorId)
      return res.status(400).json({
        success: false,
        message: "All fields required",
        data: null,
      });

    const inspiration = new Inspiration({ title, content, mediaUrl, categoryId, authorId });
    await inspiration.save();

    res.status(201).json({
      success: true,
      message: "Inspiration created successfully",
      data: inspiration,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error creating inspiration",
      data: null,
      error: error.message,
    });
  }
};

export const getInspirations = async (req: Request, res: Response) => {
  try {
    const inspirations = await Inspiration.find({ active: true });
    res.json({
      success: true,
      message: "Inspirations fetched successfully",
      data: inspirations,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error fetching inspirations",
      data: [],
      error: error.message,
    });
  }
};

export const getInspirationById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const inspiration = await Inspiration.findOne({ inspirationId: id });
    if (!inspiration)
      return res.status(404).json({
        success: false,
        message: "Inspiration not found",
        data: null,
      });

    res.json({
      success: true,
      message: "Inspiration fetched successfully",
      data: inspiration,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error fetching inspiration",
      data: null,
      error: error.message,
    });
  }
};

export const updateInspiration = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const inspiration = await Inspiration.findOneAndUpdate({ inspirationId: id }, updates, { new: true });
    if (!inspiration)
      return res.status(404).json({
        success: false,
        message: "Inspiration not found",
        data: null,
      });

    res.json({
      success: true,
      message: "Inspiration updated successfully",
      data: inspiration,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error updating inspiration",
      data: null,
      error: error.message,
    });
  }
};

export const deleteInspiration = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const inspiration = await Inspiration.findOneAndDelete({ inspirationId: id });
    if (!inspiration)
      return res.status(404).json({
        success: false,
        message: "Inspiration not found",
        data: null,
      });

    res.json({
      success: true,
      message: "Inspiration deleted successfully",
      data: inspiration,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error deleting inspiration",
      data: null,
      error: error.message,
    });
  }
};

export const getInspirationsByCategory = async (req: Request, res: Response) => {
  try {
    const { categoryId } = req.params;
    const inspirations = await Inspiration.find({ categoryId });

    if (inspirations.length === 0)
      return res.status(404).json({
        success: false,
        message: "No inspirations found for this category",
        data: [],
      });

    res.json({
      success: true,
      message: "Inspirations fetched successfully",
      data: inspirations,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      data: [],
      error: error.message,
    });
  }
};

// Get daily inspirations
export const getDailyInspirations = async (req: Request, res: Response) => {
  try {
    const inspirations = await Inspiration.aggregate([{ $sample: { size: 2 } }]);

    if (!inspirations || inspirations.length === 0)
      return res.status(404).json({
        success: false,
        message: "No inspirations found",
        data: [],
      });

    res.json({
      success: true,
      message: "Daily inspirations fetched successfully",
      data: inspirations,
    });
  } catch (error: any) {
    console.error("Error fetching daily inspirations:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      data: [],
      error: error.message,
    });
  }
};
