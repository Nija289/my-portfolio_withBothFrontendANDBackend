import express from "express";
import {
  createEducation,
  getEducations,
  getEducationById,
  updateEducation,
  deleteEducation,
  deleteAllEducations
} from "../controllers/educations.controller.js";

const router = express.Router();

router.post("/", createEducation);
router.get("/", getEducations);
router.get("/:id", getEducationById);
router.put("/:id", updateEducation);
router.delete("/:id", deleteEducation);
router.delete("/", deleteAllEducations); 

export default router;