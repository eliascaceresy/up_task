import type { Request, Response } from "express";
import Project from "../models/Project";
import Task from "../models/Task";

export default class TaskController {
  static index = async (req: Request, res: Response) => {
    try {
      const project = (req as Request & { project: InstanceType<typeof Project> }).project;
      const tasks = await Task.find({ projectId: project._id }).populate("projectId");

      res.status(200).json({ tasks });
    } catch (error) {
      console.log(error);
    }
  };

  static create = async (req: Request, res: Response) => {
    try {
      const project = (req as Request & { project: InstanceType<typeof Project> }).project;
      const task = new Task(req.body);
      task.projectId = project._id;
      const taskSaved = await task.save();
      project.tasks.push(taskSaved._id);
      await project.save();

      res.status(200).json({ task: taskSaved });
    } catch (error) {
      console.log(error);
    }
  };
}
