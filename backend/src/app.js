import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import articleRoutes from "./routes/article.routes.js";
import trackingRoutes from "./routes/tracking.routes.js";
import highlightRoutes from "./routes/highlight.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Backend Running Successfully",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api/tracking", trackingRoutes);
app.use("/api/student/highlights", highlightRoutes);
app.use("/api/analytics", analyticsRoutes);

export default app;