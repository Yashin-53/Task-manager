import { getCurrentUserProfile } from "../services/profile.service.js";
import { sendSuccess } from "../utils/response.js";

export async function getMyProfile(req, res) {
  const user = await getCurrentUserProfile(
    req.user.id
  );

  return sendSuccess(res, {
    statusCode: 200,
    message: "Profile retrieved successfully",
    data: {
      user
    }
  });
}