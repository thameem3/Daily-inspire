import { Request, Response } from "express";
import MyInspiration from "@/models/myinspiration/myInspirationModel";
import Inspiration from "@/models/Inspiration/inspirationModel"; 

export const saveInspiration = async (req: Request, res: Response) => {
  try {
    const {id} = req.body;
    const userId = (req as any).user?.id;

    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const inspiration = await Inspiration.findOne({ id });
    if (!inspiration) return res.status(404).json({ message: "Inspiration not found" });

    let myInspiration = await MyInspiration.findOne({ id, userId });

    if (myInspiration && myInspiration.saved) {
      return res.json({ message: "Already saved", myInspiration });
    }

    if (myInspiration) {
      myInspiration.saved = true;
    } else {
      
      myInspiration = new MyInspiration({
        id,
        userId,
        title: inspiration.title,
        content: inspiration.content,
        liked: false,
        saved: true,
      });
    }

    await myInspiration.save();
    res.json({ message: "Saved successfully", myInspiration });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error saving inspiration", error });
  }
};

export const likeInspiration = async (req: Request, res: Response) => {
  try {
    const { id } = req.body; 
    const userId = (req as any).user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const inspiration = await Inspiration.findOne({ id: id });
    if (!inspiration) {
      return res.status(404).json({ message: "Inspiration not found" });
    }

    let myInspiration = await MyInspiration.findOne({ id, userId });

    if (myInspiration && myInspiration.liked) {
      return res.status(400).json({ message: "Already liked" });
    }

    if (myInspiration) {
      myInspiration.liked = true;
    } else {

      myInspiration = new MyInspiration({
        id,
        userId,
        title: inspiration.title,
        content: inspiration.content,
        liked: true,
        saved: false,
      });
    }

    await myInspiration.save();

    return res.json({ message: "Liked successfully", liked: true });
  } catch (error) {
    console.error("Error in likeInspiration:", error);
    return res.status(500).json({ message: "Server error", error });
  }
};
export const deleteInspiration = async (req: Request, res: Response) => {
  try {
    const { id } = req.body; 
    const userId = (req as any).user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const result = await MyInspiration.deleteOne({ id: id, userId });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Inspiration not found or already removed" });
    }

    return res.json({ message: "Inspiration removed successfully" });
  } catch (error) {
    console.error("Error deleting inspiration:", error);
    return res.status(500).json({ message: "Server error", error });
  }
};

export const getUserInspirations = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    const inspirations = await MyInspiration.find({ userId });
    res.json(inspirations);
  } catch (error) {
    res.status(500).json({ message: "Error fetching", error });
  }
};

