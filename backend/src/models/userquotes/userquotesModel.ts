import mongoose, { Schema, Document } from "mongoose";
import { v4 as uuidv4 } from "uuid";

export interface IUserQuote extends Document {
    id: string;
    userId: string;
    title: string;
    quoteText: string;
    name?: string;
    showToAll: boolean;
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const userQuoteSchema: Schema = new Schema(
    {
        id: {
            type: String,
            required: true,
            default: uuidv4,
            unique: true
        },
        userId: {
            type: String,
            required: true
        },
        title: {
            type: String,
            required: true
        },
        quoteText: {
            type: String,
            required: true
        },
        showToAll:{
            type:Boolean,
            default:false
        },
        name: {
            type: String 
        }, 
        active: {
            type: Boolean,
            default: true,
            required: true
        }
    },
    {
        timestamps: true
    }
);
userQuoteSchema.index({ showToAll: 1, active: 1, createdAt: -1 });

export default mongoose.model<IUserQuote>("UserQuote", userQuoteSchema);
