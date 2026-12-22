import express from "express";
import path from "node:path";
import connectDB from "./config/db.js";
import { chatWithAI } from "./services/ai.js";
import models from "./lib/models.js";

await connectDB(process.env.MONGODB_URI);

const app = express();
const rootDir = path.join(import.meta.dirname, "..");

app.set("view engine", "ejs");
app.set("views", path.join(rootDir, "views"));

// Built-in middlewares
app.use(express.static(path.join(rootDir, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("pages/index", { title: "MultiAI", models });
});

app.post("/api/chat", async (req, res) => {
  const { model, messages } = req.body;

  const msg = await chatWithAI(model, messages);
  res.json(msg);
});

export default app;
