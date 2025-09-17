import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import Journal from "@/models/journal/journalModel";

interface AuthRequest extends Request {
  user?: any;
}

// Create Journal
export const createJournal = async (req: AuthRequest, res: Response) => {
  try {
    const { title, content } = req.body;
    const authorId = req.user.userId; 

    const newJournal = new Journal({
      journalId: uuidv4(),
      title,
      content,
      authorId: (req as any).user.id 
    });

    await newJournal.save();
    res.status(201).json({
      success: true,
      message: "Journal created successfully",
      data: newJournal,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error creating journal",
      data: null,
    });
  }
};

// Get All Journals of Logged User
export const getMyJournals = async (req: AuthRequest, res: Response) => {
  try {
    const journals = await Journal.find({ authorId: req.user.id });
    res.json({
      success: true,
      message: "Journals fetched successfully",
      data: journals,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error fetching journals",
      data: [],
    });
  }
};

// Update Journal
export const updateJournal = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const updated = await Journal.findOneAndUpdate(
      { journalId: id },
      { $set: req.body },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Journal not found or not yours",
        data: null,
      });
    }

    res.json({
      success: true,
      message: "Journal updated successfully",
      data: updated,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error updating journal",
      data: null,
    });
  }
};

// Delete Journal
export const deleteJournal = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const deleted = await Journal.findOneAndDelete({ journalId: id });
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Journal not found or not yours",
        data: null,
      });
    }

    res.json({
      success: true,
      message: "Journal deleted successfully",
      data: deleted,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Error deleting journal",
      data: null,
    });
  }
};