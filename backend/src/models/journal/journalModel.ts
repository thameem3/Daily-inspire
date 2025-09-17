import mongoose, { Schema, Document } from "mongoose";

export interface IJournal extends Document {
  journalId: string;
  title: string;
  content: string;
  authorId: string; 
}

const journalSchema = new Schema<IJournal>(
  {
    journalId: { type: String, unique: true, required: true },
    title: { type: String, required: true },
    content: { type: String, required: true },
    authorId: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<IJournal>("Journal", journalSchema);
