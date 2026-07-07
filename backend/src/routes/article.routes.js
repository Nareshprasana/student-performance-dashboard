import express from "express";

import {
  createArticle,
  getArticles,
  getArticleById,
  updateArticle,
  deleteArticle,
} from "../controllers/article.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";

const router = express.Router();

// Student & Teacher
router.get("/", authMiddleware, getArticles);
router.get("/:id", authMiddleware, getArticleById);

// Teacher Only
router.post(
  "/",
  authMiddleware,
  roleMiddleware("teacher"),
  createArticle
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("teacher"),
  updateArticle
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("teacher"),
  deleteArticle
);

export default router;