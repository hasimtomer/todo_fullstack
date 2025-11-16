import app from "./app";
import { connectDB } from "./config/db";

const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGO_URI || "mongodb://localhost:27017/todoapp";

(async () => {
  try {
    await connectDB(MONGO);
    app.listen(PORT, () => {
      console.log("Server listening on", PORT);
    });
  } catch (err) {
    console.error("Failed to start", err);
    process.exit(1);
  }
})();
