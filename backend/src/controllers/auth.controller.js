import { registerUser } from "../services/auth.service.js";
import { sendSuccess } from "../utils/response.js";

export async function register(req, res) {
  const user = await registerUser(req.validatedData);

  return sendSuccess(res, {
    statusCode: 201,
    message: "User registered successfully",
    data: {
      user
    }
  });
}