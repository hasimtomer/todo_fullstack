import { Schema, model } from "mongoose";

export interface ITodo {
  title: string;
  description?: string;
  completed: boolean;
  user: any;
}

const todoSchema = new Schema<ITodo>({
  title: { type: String, required: true },
  description: { type: String },
  completed: { type: Boolean, default: false },
  user: { type: Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export const Todo = model<ITodo>("Todo", todoSchema);
