import { Router } from "express";
import {
  listOrders,
  listOrdersSummary,
} from "../controllers/orderController.js";

const router = Router();

router.get("/", listOrders);
router.get("/summary", listOrdersSummary);

export default router;
