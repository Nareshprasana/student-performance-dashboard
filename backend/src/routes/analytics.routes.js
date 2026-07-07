import express from "express";

import {
  teacherAnalytics,
  studentAnalytics,
} from "../controllers/analytics.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";

const router = express.Router();

router.get(
  "/teacher",
  authMiddleware,
  roleMiddleware("teacher"),
  teacherAnalytics
);

router.get(
  "/student",
  authMiddleware,
  roleMiddleware("student"),
  studentAnalytics
);

export default router;