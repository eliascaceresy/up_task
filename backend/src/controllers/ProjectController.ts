import type { Request, Response } from "express";
import Project from "../models/Project";

export default class ProjectController {
  static index = async (req: Request, res: Response) => {
    try {
      const projects = await Project.find();
      res.status(200).jsonp({ projects });
    } catch (error) {
      console.log(error);
    }
  };

  static create = async (req: Request, res: Response) => {
    console.log(req.body);
    try {
      const project = new Project(req.body);
      const projectSaved = await project.save();
      res.status(201).json({ project: projectSaved });
    } catch (error) {
      console.log(error);
    }
  };
}
