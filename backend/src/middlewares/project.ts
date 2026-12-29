import type { Request, Response, NextFunction } from "express";
import Project from "../models/Project";

export const validateProjectExist = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      res.status(404).json({ error: "Proyecto no encontrado" });
      return;
    }
    (req as Request & { project: typeof project }).project = project;
    next();
  } catch (error) {
    res.status(500).json({ error: "Hubo un error" });
  }
};
