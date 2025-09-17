import { Response } from "express";
import { AuthRequest } from "@/middleware/authmiddleware";
import UserQuote from "@/models/userquotes/userquotesModel";

export const createQuote = async (req: AuthRequest, res: Response) => {
  try {
    const { title, quoteText } = req.body;
    const name = req.user?.name;

    const newQuote = new UserQuote({
      title,
      quoteText,
      userId: req.user!.id,
      name, 
      showToAll: req.body.showToAll || false,
      active: true,
    });

    await newQuote.save();

    res.status(201).json({
      success: true,
      message: "Quote created successfully",
      data: newQuote,
    });
  } catch (error) {
    console.error("Error creating quote:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      data: [],
      error,
    });
  }
};


export const getUserQuotes = async (req: AuthRequest, res: Response) => {
  try {
    const quotes = await UserQuote.find({
      userId: req.user!.id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "User quotes fetched successfully",
      data: quotes
    });
  } catch (error) {
    console.error("Error fetching quotes:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      data: [],
      error
    });
  }
};


export const getAllQuotes = async (req: AuthRequest, res: Response) => {
  try {
    const quotes = await UserQuote.find({ active: true }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, message: "All quotes fetched successfully", data: quotes });
  } catch (error) {
    console.error("Get all quotes error:", error);
    res.status(500).json({ success: false, message: "Server error", data: [], error });
  }
};


export const updateQuote = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, quoteText } = req.body;
    const userId = req.user?.id!;

    const quote = await UserQuote.findOne({ id, userId, active: true });
    if (!quote) {
      return res.status(404).json({ success: false, message: "Quote not found or not authorized", data: [] });
    }

    quote.title = title || quote.title;
    quote.quoteText = quoteText || quote.quoteText;

    await quote.save();
    res.status(200).json({ success: true, message: "Quote updated successfully", data: quote });
  } catch (error) {
    console.error("Update quote error:", error);
    res.status(500).json({ success: false, message: "Server error", data: [], error });
  }
};

export const deleteQuote = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id!;

    const result = await UserQuote.deleteOne({ id, userId });

    if (result.deletedCount === 0) {
      return res.status(404).json({ success: false, message: "Quote not found or not authorized", data: [] });
    }

    res.status(200).json({ success: true, message: "Quote deleted successfully", data: [] });
  } catch (error) {
    console.error("Delete quote error:", error);
    res.status(500).json({ success: false, message: "Server error", data: [], error });
  }
};


export const toggleShowToAll = async (req: AuthRequest, res: Response) => {
  try {
    const quoteId = req.params.id;
    const { showToAll } = req.body;

    const quote = await UserQuote.findOne({ id: quoteId });
    if (!quote) return res.status(404).json({ success: false, message: "Quote not found", data: [] });

    if (quote.userId !== req.user?.id) {
      return res.status(403).json({ success: false, message: "Not authorized", data: [] });
    }

    quote.showToAll = showToAll;
    await quote.save();

    res.status(200).json({ success: true, message: "Quote visibility updated", data: quote });
  } catch (error) {
    console.error("Toggle showToAll error:", error);
    res.status(500).json({ success: false, message: "Server error", data: [], error });
  }
};


export const getPublishedQuotes = async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;

    const filter = {
      showToAll: true,
      active: true
    };

    const total = await UserQuote.countDocuments(filter);

    const quotes = await UserQuote.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      success: true,
      message: "Published quotes fetched successfully",
      data: quotes,
      pagination: {
        page,
        limit,
        total
      }
    });
  } catch (error) {
    console.error("Error fetching published quotes:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      data: [],
      error
    });
  }
};


