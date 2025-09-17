import mongoose, { Schema, Document } from "mongoose";

export interface IMyInspiration extends Document {
  userId: string;
  id: string;         
  title: string;       
  content: string;     
  liked: boolean;
  saved: boolean;
}

const MyInspirationSchema: Schema = new Schema(
  {
    userId: { type: String, required: true },
    id: { type: String, required: true },
    title: { type: String, required: true },   
    content: { type: String, required: true },  
    liked: { type: Boolean, default: false },
    saved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IMyInspiration>(
  "MyInspiration",
  MyInspirationSchema
);
