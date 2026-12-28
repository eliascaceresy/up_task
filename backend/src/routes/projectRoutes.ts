import { Router } from "express";
import ProjectController from "../controllers/ProjectController";
import { handleInputErrors, valdiateProject } from "../middlewares/validations";

const router = Router();

router.get("/", ProjectController.index);
router.post("/", valdiateProject, handleInputErrors, ProjectController.create);

export default router;
