import { Router } from "express";
import { showInfo } from "../controllers/infoController.js";

const router = Router();

router.get("/", showInfo);

export default router;
