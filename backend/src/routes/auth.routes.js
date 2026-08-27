import { Router } from "express";

import {
  register,
  login
} from "../controllers/auth.controller.js";

import { getMyProfile } from "../controllers/profile.controller.js";

import {
  validateRegisterData,
  validateLoginData
} from "../dto/auth.dto.js";

import { validateRequest } from "../middlewares/validate.middleware.js";
import { authenticate } from "../middlewares/auth.middleware.js";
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

router.get(
  "/me",
  authenticate,
  asyncHandler(getMyProfile)
);

export default router;