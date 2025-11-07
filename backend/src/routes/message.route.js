import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import {
  getUsersForSidebar,
  getMessages,
  sendMessage,
} from "../controllers/message.controller.js";

const router = express.Router();

// Sidebar Users
router.get("/users", protectRoute, getUsersForSidebar);

// Get messages between two users
router.get("/:id", protectRoute, getMessages);

// Send a new message
router.post("/send/:id", protectRoute, sendMessage);

export default router;
