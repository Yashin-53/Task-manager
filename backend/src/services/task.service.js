import { Task } from "../domain/index.js";
import AppError from "../errors/app-error.js";
import { createSafeTaskResponse } from "../utils/task-response.js";

async function findOwnedTask({
  taskId,
  userId
}) {
  const task = await Task.findOne({
    where: {
      id: taskId,
      userId
    }
  });

  if (!task) {
    throw new AppError(
      "Task not found",
      404
    );
  }

  return task;
}

export async function createTask({
  userId,
  title,
  description,
  dueDate
}) {
  const task = await Task.create({
    userId,
    title,
    description,
    dueDate,
    status: "PENDING"
  });

  return createSafeTaskResponse(task);
}

export async function getUserTasks({
  userId,
  status
}) {
  const whereCondition = {
    userId
  };

  if (status) {
    whereCondition.status = status;
  }

  const tasks = await Task.findAll({
    where: whereCondition,
    order: [["createdAt", "DESC"]]
  });

  return tasks.map(createSafeTaskResponse);
}

export async function getUserTaskById({
  taskId,
  userId
}) {
  const task = await findOwnedTask({
    taskId,
    userId
  });

  return createSafeTaskResponse(task);
}

export async function updateUserTask({
  taskId,
  userId,
  updateData
}) {
  const task = await findOwnedTask({
    taskId,
    userId
  });

  await task.update(updateData);

  return createSafeTaskResponse(task);
}

export async function deleteUserTask({
  taskId,
  userId
}) {
  const task = await findOwnedTask({
    taskId,
    userId
  });

  await task.destroy();
}