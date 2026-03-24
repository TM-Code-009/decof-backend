import { Router } from "express";
import { createProject, getOneProject, getProjects } from "../controllers/project.controller";

const router = Router();

router.post("/", createProject);
router.get("/", getProjects);
router.get("/:id", getOneProject);

export default router;