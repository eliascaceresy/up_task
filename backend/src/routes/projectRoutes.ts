import { Router } from "express";
import ProjectController from "../controllers/ProjectController";
import { handleInputErrors, valdiateProject, validateId } from "../middlewares/validations";

const router = Router();

router.get("/", ProjectController.index);
router.post("/", valdiateProject, handleInputErrors, ProjectController.create);
router.get("/:id", validateId, handleInputErrors, ProjectController.show);
router.put("/:id", validateId, valdiateProject, handleInputErrors, ProjectController.update);
router.delete("/:id", validateId, handleInputErrors, ProjectController.delete);

export default router;
