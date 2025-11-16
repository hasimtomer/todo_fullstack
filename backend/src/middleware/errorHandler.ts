import { Request, Response, NextFunction } from "express";
import { Log } from "../models/Log";

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  console.error(err);
  // write to logs collection
  Log.create({ level: "error", message: err.message || "Server error", meta: { stack: err.stack } }).catch(console.error);

  res.status(err.status || 500).json({ message: err.message || "Internal server error" });
}
