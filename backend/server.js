import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import testRoutes from "./routes/testRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import newsRoutes from "./routes/newsRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


connectDB();

app.get("/", (req, res) => {
  res.send("News Portal API is Running");
});
app.use("/api/auth", authRoutes);

app.use("/api/test", testRoutes);



app.use("/api/categories", categoryRoutes);
app.use("/api/news", newsRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});