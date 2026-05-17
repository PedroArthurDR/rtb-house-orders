import express from "express";
import cors from "cors";
import orderRoutes from "./routes/orderRoutes.js";
import infoRoutes from "./routes/infoRoutes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  })
);

app.use(express.json());

app.use("/api/orders", orderRoutes);
app.use("/api/info", infoRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use(errorHandler);

export default app;
