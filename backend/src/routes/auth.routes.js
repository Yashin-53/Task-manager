import { Router } from "express";

import { register } from "../controllers/auth.controller.js";
import { validateRegisterData } from "../dto/auth.dto.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import { asyncHandler } from "../utils/async-handler.js";

const router = Router();

router.post(
  "/register",
  validateRequest(validateRegisterData),
  asyncHandler(register)
);

export default router;