import { Router } from "express";

import {
  createMyTask,
  getMyTasks,
  getMyTaskById,
  updateMyTask,
  deleteMyTask
} from "../controllers/task.controller.js";

import {
  validateCreateTaskData,
  validateUpdateTaskData
} from "../dto/task.dto.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import { validateTaskStatusFilter } from "../middlewares/task-filter.middleware.js";
import { validateTaskId } from "../middlewares/task-id.middleware.js";

import { asyncHandler } from "../utils/async-handler.js";

const router = Router();

router.use(authenticate);

router.post(
  "/",
  validateRequest(validateCreateTaskData),
  asyncHandler(createMyTask)
);

router.get(
  "/",
  validateTaskStatusFilter,
  asyncHandler(getMyTasks)
);

router.get(
  "/:id",
  validateTaskId,
  asyncHandler(getMyTaskById)
);

router.put(
  "/:id",
  validateTaskId,
  validateRequest(validateUpdateTaskData),
  asyncHandler(updateMyTask)
);

router.delete(
  "/:id",
  validateTaskId,
  asyncHandler(deleteMyTask)
);

export default router;