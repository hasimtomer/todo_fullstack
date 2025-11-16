import { Schema, model } from "mongoose";

const logSchema = new Schema({
  level: { type: String, default: "error" },
  message: String,
  meta: Schema.Types.Mixed,
  createdAt: { type: Date, default: Date.now }
});

export const Log = model("Log", logSchema);
