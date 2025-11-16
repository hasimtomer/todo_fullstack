import { Router } from "express";
import { Todo } from "../models/Todo";
import { authMiddleware, AuthRequest } from "../middleware/auth";

const router = Router();

router.use(authMiddleware);

// create todo
router.post("/", async (req: AuthRequest, res, next) => {
  try {
    const { title, description } = req.body;
    const todo = await Todo.create({ title, description, user: req.user!.id });
    res.status(201).json(todo);
  } catch (err) { next(err); }
});

// list todos (for user)
router.get("/", async (req: AuthRequest, res, next) => {
  try {
    const todos = await Todo.find({ user: req.user!.id }).sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) { next(err); }
});

// update todo
router.put("/:id", async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params;
    const t = await Todo.findOneAndUpdate({ _id: id, user: req.user!.id }, req.body, { new: true });
    if (!t) return res.status(404).json({ message: "Not found" });
    res.json(t);
  } catch (err) { next(err); }
});

// delete
router.delete("/:id", async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params;
    const t = await Todo.findOneAndDelete({ _id: id, user: req.user!.id });
    if (!t) return res.status(404).json({ message: "Not found" });
    res.json({ success: true });
  } catch (err) { next(err); }
});

export default router;
