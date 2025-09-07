import express from "express";
import jwt from "jsonwebtoken";
import z from "zod";
import { ContentModel, LinkModel, TagModel, UserModel } from "./db.js";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import { JWT_SECRET,MONGO_URI } from "./config.js";
import { userMiddleware } from "./middleware.js";
import { link } from "fs";
import { hash } from "crypto";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

mongoose.connect(MONGO_URI);
const UserSchema = z.object({
  username: z.email().min(3).max(100),
  password: z
    .string()
    .min(6)
    .max(100)
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
      /[^A-Za-z0-9]/,
      "Password must contain at least one special character"
    ),
});

const app = express();
app.use(express.json());
app.post("/api/v1/signup", async (req, res) => {
  const { username, password } = req.body;
  const { success, error } = UserSchema.safeParse({ username, password });
  if (!success) {
    return res.status(411).json({ error: error.message });
  }
  try {
    const exists = await UserModel.findOne({ username });

    if (exists) {
      return res.status(409).json({ error: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 5);
    const user = await UserModel.create({
      username: username,
      password: hashedPassword,
    });
    const token = jwt.sign({ id: user._id }, JWT_SECRET);
    return res.status(201).json({ token });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/v1/login", async (req, res) => {
  const { username, password } = req.body;
  const { success, error } = UserSchema.safeParse({ username, password });
  if (!success) {
    return res.status(411).json({ error: error.message });
  }
  try {
    const user = await UserModel.findOne({ username });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ error: "Invalid password" });
    }
    const token = jwt.sign({ id: user._id }, JWT_SECRET);
    return res.status(200).json({ token });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error });
  }
});

app.post("/api/v1/content", userMiddleware, async (req, res) => {
  const { link, title, type } = req.body;
  
  try {
    console.log(req.body);
    await ContentModel.create({
      link,
      title: title,
      type,
      userId: req.userId,
      tags: [],
    });
    

    return res.status(200).json({ message: "Content created" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error });
  }
});

app.get("/api/v1/content", userMiddleware, async (req, res) => {
  try {
    
    const userId = req.userId;
    const content = await ContentModel.find({ userId }).populate("userId", "username");
    return res.status(200).json(content);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error });
  }
});

app.delete("/api/v1/content", userMiddleware, async (req, res) => {
  try {
    const userId = req.userId;
    const contentId = req.body.contentId;
    await ContentModel.deleteOne({ 
      contentId,
       userId 
    });
    return res.status(200).json({ message: "Content deleted" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error });
  }
});

app.post("/api/v1/brain/share", userMiddleware, async (req, res) => {
  try {
    const { share } = req.body;
    if (!share) {
      await LinkModel.deleteOne({ userId: req.userId });
      return res.status(400).json({ message: "Share content is disabled" });
    }
    
      const hashLink = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

      await LinkModel.create({
        hash:hashLink,
        userId: req.userId,
      });

    return res.status(200).json({
      message: "Link created",
      link: `http://localhost:3000/api/v1/brain/share/${hashLink}`,
    });
  } catch (error) {
    return res.status(500).json({ error });
  }
});

app.get("/api/v1/brain/share/:id", async(req, res) => {
  const { id } = req.params;
  try{
    const link = await LinkModel.findOne({ hash: id }).populate("userId", "username");
    if(!link){
      return res.status(404).json({ error: "Link not found" });
    }
    const content = await ContentModel.find({ userId: link.userId }).populate("userId", "username");
    return res.status(200).json({ content });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error });
  }
});

app.listen(3000);
