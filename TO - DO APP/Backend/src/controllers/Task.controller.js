import Task from "../models/Task.js";

export const createTask = async (req, res) => {
  res.json(await Task.create({ ...req.body, user: req.userId }));
};

export const getTasks = async (req, res) => {
  const { status } = req.query;
  const q = { user: req.userId };
  if (status) q.status = status;
  res.json(await Task.find(q));
};

export const updateTask = async (req, res) => {
  res.json(
    await Task.findByIdAndUpdate(req.params.id, req.body, { new: true })
  );
};

export const deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
