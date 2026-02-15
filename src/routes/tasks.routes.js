const express = require("express");
const {
  createTaskHandler,
  listTasksHandler,
  patchTaskHandler,
  deleteTaskHandler,
} = require("../controllers/tasks.controller");

const router = express.Router();

router.post("/", createTaskHandler);
router.get("/", listTasksHandler);
router.patch("/:id", patchTaskHandler);
router.delete("/:id", deleteTaskHandler);

module.exports = router;
