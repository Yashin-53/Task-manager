import AppError from "../errors/app-error.js";

const ALLOWED_TASK_STATUSES = [
  "PENDING",
  "COMPLETED"
];

export function validateTaskStatusFilter(req, res, next) {
  const statusQuery = req.query.status;

  if (!statusQuery) {
    req.taskStatusFilter = undefined;
    return next();
  }

  if (typeof statusQuery !== "string") {
    return next(
      new AppError(
        "Task status filter must be text",
        400
      )
    );
  }

  const normalizedStatus = statusQuery
    .trim()
    .toUpperCase();

  if (!ALLOWED_TASK_STATUSES.includes(normalizedStatus)) {
    return next(
      new AppError(
        "Status filter must be either PENDING or COMPLETED",
        400
      )
    );
  }

  req.taskStatusFilter = normalizedStatus;

  next();
}