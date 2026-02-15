const {
    createTask,
    listTasks,
    updateTask,
    deleteTask,
  } = require("../services/tasks.service");
  
  function badRequest(res, message, details) {
    return res.status(400).json({ error: { message, ...(details ? { details } : {}) } });
  }
  
  function notFound(res, message = "Task not found") {
    return res.status(404).json({ error: { message } });
  }
  
  function parseCompletedQuery(value) {
    if (value === undefined) return undefined;
    if (value === "true") return true;
    if (value === "false") return false;
    return null; // invalid
  }
  
  // POST /tasks
  function createTaskHandler(req, res, next) {
    try {
      const { title, completed } = req.body ?? {};
  
      if (typeof title !== "string" || title.trim().length === 0) {
        return badRequest(res, "title is required and must be a non-empty string");
      }
      if (completed !== undefined && typeof completed !== "boolean") {
        return badRequest(res, "completed must be a boolean if provided");
      }
  
      const task = createTask({ title: title.trim(), completed });
      return res.status(201).json(task);
    } catch (err) {
      return next(err);
    }
  }
  
  // GET /tasks
  function listTasksHandler(req, res, next) {
    try {
      const parsed = parseCompletedQuery(req.query.completed);
      if (parsed === null) {
        return badRequest(res, "completed query must be 'true' or 'false' if provided");
      }
  
      const tasks = listTasks({ completed: parsed });
      return res.status(200).json(tasks);
    } catch (err) {
      return next(err);
    }
  }
  
  // PATCH /tasks/:id
  function patchTaskHandler(req, res, next) {
    try {
      const { id } = req.params;
      const { title, completed } = req.body ?? {};
  
      const hasTitle = title !== undefined;
      const hasCompleted = completed !== undefined;
  
      if (!hasTitle && !hasCompleted) {
        return badRequest(res, "At least one of 'title' or 'completed' must be provided");
      }
      if (hasTitle && (typeof title !== "string" || title.trim().length === 0)) {
        return badRequest(res, "title must be a non-empty string if provided");
      }
      if (hasCompleted && typeof completed !== "boolean") {
        return badRequest(res, "completed must be a boolean if provided");
      }
  
      const updated = updateTask(id, {
        ...(hasTitle ? { title: title.trim() } : null),
        ...(hasCompleted ? { completed } : null),
      });
  
      if (!updated) return notFound(res);
      return res.status(200).json(updated);
    } catch (err) {
      return next(err);
    }
  }
  
  // DELETE /tasks/:id
  function deleteTaskHandler(req, res, next) {
    try {
      const { id } = req.params;
  
      const ok = deleteTask(id);
      if (!ok) return notFound(res);
  
      return res.status(204).send();
    } catch (err) {
      return next(err);
    }
  }
  
  module.exports = {
    createTaskHandler,
    listTasksHandler,
    patchTaskHandler,
    deleteTaskHandler,
  };
  