import { Router } from "express";
import ProjectController from "../controllers/ProjectController";
import { handleInputErrors, valdiateProject, validateTask, validateId } from "../middlewares/validations";
import TaskController from "../controllers/TaskController";
import { validateProjectExist } from "../middlewares/project";

const router = Router();

// Routes for projects
router.get("/", ProjectController.index);
router.post("/", valdiateProject, handleInputErrors, ProjectController.create);
router.get("/:id", validateId, handleInputErrors, ProjectController.show);
router.put("/:id", validateId, valdiateProject, handleInputErrors, ProjectController.update);
router.delete("/:id", validateId, handleInputErrors, ProjectController.delete);

// Routes for taks
router.get("/:id/tasks", validateId, validateProjectExist, TaskController.index);
router.post("/:id/tasks", validateId, validateProjectExist, validateTask, handleInputErrors, TaskController.create);

export default router;
