import { Router } from "express";

import { validateUpdateTaskData } from "../dto/task.dto.js";

import { validateRequest } from "../middlewares/validate.middleware.js";
import { sendSuccess } from "../utils/response.js";

const router = Router();

router.put(
  "/task-update-validation",
  validateRequest(validateUpdateTaskData),
  (req, res) => {
    return sendSuccess(res, {
      message: "Task update data is valid",
      data: req.validatedData
    });
  }
);

export default router;