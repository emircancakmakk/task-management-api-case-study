const express = require("express");
const tasksRouter = require("./routes/tasks.routes");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

app.use(express.json());

app.use("/tasks", tasksRouter);

app.use((req, res) => {
  res.status(404).json({ error: { message: "Route not found" } });
});

app.use(errorMiddleware);

module.exports = app;
