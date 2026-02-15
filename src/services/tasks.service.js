const { randomUUID } = require("crypto");

const tasks = [];

function generateId() {
  if (typeof randomUUID === "function") return randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/**
 * @param {{title: string, completed?: boolean}} input
 * @returns {{id: string, title: string, completed: boolean, createdAt: string}}
 */
function createTask(input) {
  const task = {
    id: generateId(),
    title: input.title,
    completed: input.completed ?? false,
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  return task;
}

/**
 * @param {{completed?: boolean}} [filters]
 * @returns {Array}
 */
function listTasks(filters = {}) {
  if (typeof filters.completed === "boolean") {
    return tasks.filter((t) => t.completed === filters.completed);
  }
  return [...tasks];
}

/**
 * @param {string} id
 * @param {{title?: string, completed?: boolean}} patch
 * @returns {object|null}
 */
function updateTask(id, patch) {
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) return null;

  const existing = tasks[idx];
  const updated = {
    ...existing,
    ...(patch.title !== undefined ? { title: patch.title } : null),
    ...(patch.completed !== undefined ? { completed: patch.completed } : null),
  };

  tasks[idx] = updated;
  return updated;
}

/**
 * @param {string} id
 * @returns {boolean}
 */
function deleteTask(id) {
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) return false;
  tasks.splice(idx, 1);
  return true;
}

module.exports = {
  createTask,
  listTasks,
  updateTask,
  deleteTask,

  _tasks: tasks,
};
