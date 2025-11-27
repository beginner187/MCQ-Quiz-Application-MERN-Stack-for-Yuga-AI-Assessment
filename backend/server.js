import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import "dotenv/config";
import questionRouter from "./route/questionRoute.js";

// app config
const app = express();
const port = process.env.PORT || 4000;

// middlewares
app.use(express.json());
app.use(cors());

// connect to database
connectDB();

// api endPoints
app.use("/api/questions", questionRouter);

app.get((req, res) => {
  res.send("Api working ...");
});

app.listen(port, () => {
  console.log(`server is running on http://localhost:${port}`);
});
