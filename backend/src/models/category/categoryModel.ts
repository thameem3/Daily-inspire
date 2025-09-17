import mongoose, { Document, Schema } from "mongoose";
import { v4 as uuidv4 } from "uuid";

export interface ICategory extends Document {
  name: string;
  description?: string;
  categoryId: string; 
  createdAt: Date;
  updatedAt: Date;
}

const categorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true },
    description: { type: String },
    categoryId: { type: String, default: uuidv4, unique: true }, 
  },
  { timestamps: true }
);

export default mongoose.model<ICategory>("Category", categorySchema);
