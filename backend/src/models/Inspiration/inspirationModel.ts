import mongoose, { Document, Schema } from "mongoose";
import { v4 as uuidv4 } from "uuid";

export interface IInspiration extends Document {
  id: string;
  title: string;
  content: string;
  mediaUrl?: string;
  categoryname:string;
  categoryId: string;
  authorId: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const inspirationSchema = new Schema<IInspiration>({
  id: { type: String, default: uuidv4, unique: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  mediaUrl: { type: String },
  categoryname:{type:String},
  categoryId: { type: String, required: true },
  authorId: { type: String, required: true },
  active: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model<IInspiration>("Inspiration", inspirationSchema);
