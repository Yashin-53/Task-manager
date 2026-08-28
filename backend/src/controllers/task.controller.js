import {
  createTask,
  getUserTasks,
  getUserTaskById,
  updateUserTask,
  deleteUserTask
} from "../services/task.service.js";

import { sendSuccess } from "../utils/response.js";

export async function createMyTask(req, res) {
  const task = await createTask({
    userId: req.user.id,
    ...req.validatedData
  });

  return sendSuccess(res, {
    statusCode: 201,
    message: "Task created successfully",
    data: {
      task
    }
  });
}

export async function getMyTasks(req, res) {
  const tasks = await getUserTasks({
    userId: req.user.id,
    status: req.taskStatusFilter
  });

  return sendSuccess(res, {
    statusCode: 200,
    message: "Tasks retrieved successfully",
    data: {
      tasks,
      total: tasks.length
    }
  });
}

export async function getMyTaskById(req, res) {
  const task = await getUserTaskById({
    taskId: req.taskId,
    userId: req.user.id
  });

  return sendSuccess(res, {
    statusCode: 200,
    message: "Task retrieved successfully",
    data: {
      task
    }
  });
}

export async function updateMyTask(req, res) {
  const task = await updateUserTask({
    taskId: req.taskId,
    userId: req.user.id,
    updateData: req.validatedData
  });

  return sendSuccess(res, {
    statusCode: 200,
    message: "Task updated successfully",
    data: {
      task
    }
  });
}

export async function deleteMyTask(req, res) {
  await deleteUserTask({
    taskId: req.taskId,
    userId: req.user.id
  });

  return sendSuccess(res, {
    statusCode: 200,
    message: "Task deleted successfully",
    data: null
  });
}