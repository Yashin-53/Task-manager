import { Router } from "express";

import {
  register,
  login
} from "../controllers/auth.controller.js";

import {
  validateRegisterData,
  validateLoginData
} from "../dto/auth.dto.js";

import { validateRequest } from "../middlewares/validate.middleware.js";
import { asyncHandler } from "../utils/async-handler.js";

const router = Router();

router.post(
  "/register",
  validateRequest(validateRegisterData),
  asyncHandler(register)
);

router.post(
  "/login",
  validateRequest(validateLoginData),
  asyncHandler(login)
);

export default router;