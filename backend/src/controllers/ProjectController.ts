import type { Request, Response } from "express";

export default class ProjectController {
  static index = async (req: Request, res: Response) => {
    res.json("Hola mundo");
  };
}
