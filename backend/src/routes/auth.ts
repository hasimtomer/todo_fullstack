import { Router, Request, Response, NextFunction } from "express";
import { User } from "../models/User";
import { signToken } from "../utils/jwt";

const router = Router();

// ------------------------
// Signup Route
// ------------------------
router.post(
  "/signup",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body;

      const exists = await User.findOne({ email });
      if (exists) {
        return res.status(400).json({ message: "User already exists" });
      }

      const user = await User.create({ email, password });
      const token = signToken({ id: user._id, email: user.email });

      res.json({
        token,
        user: { id: user._id, email: user.email },
      });
    } catch (err) {
      next(err);
    }
  }
);

// ------------------------
// Login Route
// ------------------------
router.post(
  "/login",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ message: "Invalid credentials" });
      }

      // Type-safe password check (your User model must define comparePassword)
      const ok = await (user as any).comparePassword(password);
      if (!ok) {
        return res.status(400).json({ message: "Invalid credentials" });
      }

      const token = signToken({ id: user._id, email: user.email });

      res.json({
        token,
        user: { id: user._id, email: user.email },
      });
    } catch (err) {
      next(err);
    }
  }
);

// ------------------------
// Forgot Password (Basic Placeholder)
// ------------------------
router.post("/forgot", async (req: Request, res: Response) => {
  res.json({
    message: "If this were real, we'd send a reset email.",
  });
});

export default router;
