import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import { initDB } from "./utils/db.js";
import authRouter from "./routes/auth.route.js";
import moviesRouter from "./routes/movies.route.js";
import reviewsRouter from "./routes/reviews.route.js";
import watchlistRouter from "./routes/watchlist.route.js";
import { createDefaultAdmin } from "./utils/admin.js";

dotenv.config();
initDB().then(() => {
  createDefaultAdmin();
});

const app = express();
const PORT = process.env.PORT || 3000;

app.use(morgan("dev"));
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/movies", moviesRouter);
app.use("/api/reviews", reviewsRouter);
app.use("/api/watchlist", watchlistRouter);

app.use((req, res) => {
  res.status(404).json({ Error: "Page Not Found" });
});
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ err: "Something went wrong", message: err.message });
});

app.listen(PORT, () => {
  console.log(`App listeting on port ${PORT}`);
});
