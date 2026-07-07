import express from "express";

import {
  saveHighlight,
  getMyHighlights,
  deleteHighlight,
} from "../controllers/highlight.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("student"),
  saveHighlight
);

router.get(
  "/",
  authMiddleware,
  roleMiddleware("student"),
  getMyHighlights
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("student"),
  deleteHighlight
);

export default router;