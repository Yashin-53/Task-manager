import { User } from "../domain/index.js";
import AppError from "../errors/app-error.js";
import { createSafeUserResponse } from "../utils/user-response.js";

export async function getCurrentUserProfile(userId) {
  const user = await User.findByPk(userId);

  if (!user) {
    throw new AppError(
      "User profile not found",
      404
    );
  }

  if (!user.isActive) {
    throw new AppError(
      "Your account has been deactivated. Contact the administrator.",
      403
    );
  }

  return createSafeUserResponse(user);
}