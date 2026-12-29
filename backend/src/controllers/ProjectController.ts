import type { Request, Response } from "express";
import Project from "../models/Project";

export default class ProjectController {
  static index = async (req: Request, res: Response) => {
    try {
      const projects = await Project.find();
      res.status(200).json({ projects });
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

  static show = async (req: Request, res: Response) => {
    console.log(req.params.id);
    try {
      const project = await Project.findById(req.params.id).populate("tasks");

      if (!project) {
        res.status(404).json({ error: "Proyecto no encontrado" });
        return;
      }

      res.json({ project });
    } catch (error) {
      console.log(error);
    }
  };

  static update = async (req: Request, res: Response) => {
    try {
      const project = await Project.findById(req.params.id);

      if (!project) {
        res.status(404).json({ error: "Proyecto no encontrado" });
        return;
      }

      const savedProject = await project.updateOne(req.body);
      res.json({ project: savedProject });
    } catch (error) {
      console.log(error);
    }
  };

  static delete = async (req: Request, res: Response) => {
    console.log(req.params.id);
    try {
      const project = await Project.findById(req.params.id);

      if (!project) {
        res.status(404).json({ error: "Proyecto no encontrado" });
        return;
      }

      await project.deleteOne();

      res.json({ msg: "Proyecto eliminado" });
    } catch (error) {
      console.log(error);
    }
  };
}
