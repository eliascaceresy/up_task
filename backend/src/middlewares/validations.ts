import { Request, Response, NextFunction } from "express";
import { check, param, validationResult } from "express-validator";

export const valdiateProject = async (req: Request, res: Response, next: NextFunction) => {
  //Validacion
  await check("name").notEmpty().withMessage("El nombre es obligatorio").run(req);
  await check("client").notEmpty().withMessage("El cliente es obligatorio").run(req);
  await check("description").notEmpty().withMessage("Ingrese una descripción").run(req);
  next();
};

export const handleInputErrors = (req: Request, res: Response, next: NextFunction) => {
  let errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

export const validateId = async (req: Request, res: Response, next: NextFunction) => {
  await param("id").isMongoId().withMessage("ID no valido").run(req);
  next();
};

export const validateTask = async (req: Request, res: Response, next: NextFunction) => {
  //Validacion
  await check("name").notEmpty().withMessage("El nombre es obligatorio").run(req);
  await check("description").notEmpty().withMessage("Ingrese una descripción").run(req);
  next();
};
